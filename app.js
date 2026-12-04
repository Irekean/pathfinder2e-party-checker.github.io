import {
  METRIC_GROUPS,
  TRADITIONS,
  ATTRIBUTE_BONUSES,
  PARTY_FEATS,
  CLASSES
} from "./data.js";

const state = {
  nextId: 1,
  members: [],
  activeFeats: {} // featId -> count (number)
};

const OVERLAP_THRESHOLDS = {
  sustainDpr: 88,
  targetAC: 50,
  targetFortitude: 60,
  targetReflex: 60,
  targetWill: 50,
  default: 60
};

function addModifiers(target, source, multiplier = 1) {
  if (!source) return;
  for (const [key, val] of Object.entries(source)) {
    target[key] = (target[key] || 0) + val * multiplier;
  }
}

function computeMemberProfile(member) {
  const cls = CLASSES[member.classKey];
  const scores = {};

  // 1. Class base
  addModifiers(scores, cls.base, 1);

  // 2. Fixed or selected spell tradition
  const traditionName = cls.fixedTradition || member.extras.tradition;
  if (traditionName && TRADITIONS[traditionName]) {
    addModifiers(scores, TRADITIONS[traditionName], 1);
  }

  // 3. Optional subclass
  if (cls.subclasses && member.subclass && cls.subclasses[member.subclass]) {
    addModifiers(scores, cls.subclasses[member.subclass], 1);
  }

  // 4. Extra class selects (combat style, font, thesis, etc.)
  for (const spec of cls.extraSelects || []) {
    const selected = member.extras[spec.key];
    if (selected && spec.options[selected]) {
      addModifiers(scores, spec.options[selected], 1);
    }
  }

  // 5. Main & Secondary attributes
  addModifiers(scores, ATTRIBUTE_BONUSES[member.primaryAttr], 1.0);
  addModifiers(scores, ATTRIBUTE_BONUSES[member.secondaryAttr], 0.6);

  // Clamp individual member scores to [0, 100]
  for (const key of Object.keys(scores)) {
    scores[key] = Math.max(0, Math.min(100, Math.round(scores[key])));
  }
  return scores;
}

function computePartyTotals() {
  const partySize = state.members.length;

  if (partySize === 0) {
    return {};
  }

  const memberProfiles = state.members.map((m) => ({
    member: m,
    label: `${CLASSES[m.classKey].label}${m.subclass ? ` (${m.subclass})` : ""}`,
    scores: computeMemberProfile(m)
  }));

  // Debug: log party composition and per-member scores
  console.group("🔍 Party Totals Debug");
  console.log(`Party size: ${partySize}`);
  memberProfiles.forEach((p) => {
    console.log(`  ${p.label}:`, p.scores);
  });

  const results = {};

  for (const group of METRIC_GROUPS) {
    for (const metric of group.metrics) {
      const k = metric.key;
      const overlapCutoff = OVERLAP_THRESHOLDS[k] ?? OVERLAP_THRESHOLDS.default;
      const isSumMode = metric.mode === "sum";
      const scale = 5 / partySize; // PFS scaling factor: 4-party = 1.25x, 2-party = 2.5x

      // Sort contributors highest to lowest
      const ranked = memberProfiles
        .map((p) => ({ label: p.label, val: p.scores[k] || 0 }))
        .filter((x) => x.val > 0)
        .sort((a, b) => b.val - a.val);

      let total = 0;
      const highContributors = [];

      if (ranked.length > 0) {
        if (isSumMode) {
          // SUM mode: aggregate all party members' contributions.
          // No PFS scaling factor — the raw sum represents total party coverage.
          // If the sum exceeds ~100%, it indicates niche overlap (multiple members
          // stacking the same role).
          let rawSum = 0;
          for (const r of ranked) {
            rawSum += r.val;
          }
          total = rawSum;

          // Track high contributors (those providing significant portions)
          for (const r of ranked) {
            if (r.val >= 30) {
              highContributors.push(r.label);
            }
          }
        } else {
          // PEAK mode: take highest value, apply overlap penalty for additional investers
          total = ranked[0].val;
          if (ranked[0].val >= overlapCutoff) highContributors.push(ranked[0].label);

          for (let i = 1; i < ranked.length; i++) {
            if (ranked[i].val >= overlapCutoff) {
              total += (ranked[i].val - (overlapCutoff - 5)) * 0.75;
              highContributors.push(ranked[i].label);
            }
          }
        }
      }

      // Add bonuses from party feats (count × bonus value)
      for (const feat of PARTY_FEATS) {
        const count = state.activeFeats[feat.id] || 0;
        if (count > 0 && feat.bonus[k]) {
          const featContribution = feat.bonus[k] * count;
          total += featContribution;
          // Treat each feat that contributes ≥20 points (unscaled) as a virtual contributor
          if (feat.bonus[k] >= 20) {
            highContributors.push(`Party feat: ${feat.label}`);
          }
        }
      }

      console.log(`  ${metric.label} [${isSumMode ? "SUM" : "PEAK"}]: total=${Math.round(total)}, scale=${scale.toFixed(2)}, contributors: [${highContributors.join(", ") || "none"}]`);

      results[k] = {
        value: Math.round(total),
        contributors: highContributors
      };
    }
  }

  console.groupEnd();
  return results;
}

function renderDashboard() {
  const container = document.getElementById("stats-dashboard");
  const totals = computePartyTotals();

  container.innerHTML = METRIC_GROUPS.map((group) => {
    const isScrollable = group.metrics.length > 8 ? "scrollable" : "";
    const rowsHtml = group.metrics
  .map((m) => {
    const { value, contributors } = totals[m.key];
    const barWidth = Math.min(100, value);
    const isOverload = value > 120;
    const isLow = value < 50;

    const statusClass = isOverload
      ? "is-overload"
      : isLow
        ? "is-low"
        : value >= 85
          ? "is-strong"
          : "";

    let tooltipText = "";
    let badge = "";

    if (isOverload) {
      if (contributors.length >= 2) {
        tooltipText = `Niche overlap (${contributors.join(", ")}). Consider diversifying roles instead of stacking ${m.label}.`;
      } else {
        tooltipText = `Heavy stacking on ${m.label} (${contributors.join(", ") || "single source"}). Consider spreading bonuses across different metrics.`;
      }
      badge = `<span class="status-badge" title="${tooltipText}">Overlap!</span>`;
    } else if (isLow) {
      tooltipText = `Low coverage (${value}%). Consider covering ${m.label} through class choices, attributes, or party skill feats.`;
      badge = `<span class="status-badge" title="${tooltipText}">Too low!</span>`;
    }

    return `
      <div class="stat-row ${statusClass}" ${tooltipText ? `title="${tooltipText}"` : ""}>
        <div class="stat-header">
          <span>${m.label}${badge}</span>
          <span class="stat-value">${value}%</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill" style="width:${barWidth}%"></div>
        </div>
      </div>`;
  })
  .join("");

    return `
      <article class="panel stat-group">
        <h2>${group.title}</h2>
        <div class="stat-list ${isScrollable}">${rowsHtml}</div>
      </article>`;
  }).join("");
}

function renderPartyFeats() {
  const container = document.getElementById("party-feats-list");
  container.replaceChildren(
    ...PARTY_FEATS.map((feat) => {
      const label = document.createElement("label");
      label.className = "feat-item";

      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.value = state.activeFeats[feat.id] ?? 0;
      input.addEventListener("input", () => {
        const partySize = state.members.length;
        const val = parseInt(input.value, 10) || 0;
        input.value = Math.max(0, Math.min(val, partySize));
        state.activeFeats[feat.id] = Math.max(0, Math.min(parseInt(input.value, 10) || 0, partySize));
        renderDashboard();
      });

      const span = document.createElement("span");
      span.textContent = feat.label;

      label.append(input, span);
      return label;
    })
  );
}

function populateSelect(selectEl, options, selectedValue) {
  selectEl.replaceChildren(
    ...options.map((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      option.selected = opt === selectedValue;
      return option;
    })
  );
}

function createMember(classKey = "fighter") {
  const cls = CLASSES[classKey];
  const subclassKeys = cls.subclasses ? Object.keys(cls.subclasses) : [];
  const extras = {};
  for (const spec of cls.extraSelects || []) {
    extras[spec.key] = Object.keys(spec.options)[0];
  }
  return {
    id: state.nextId++,
    classKey,
    subclass: subclassKeys[0] || "",
    primaryAttr: cls.primaryOptions[0],
    secondaryAttr: cls.secondaryOptions[0],
    extras
  };
}

function renderExtraSelects(cardEl, member) {
  const drawer = cardEl.querySelector(".extra-drawer");
  const container = cardEl.querySelector(".extra-fields");
  const specs = CLASSES[member.classKey].extraSelects || [];

  container.replaceChildren();

  if (specs.length === 0) {
    drawer.classList.remove("is-open");
    return;
  }

  for (const spec of specs) {
    const optionKeys = Object.keys(spec.options);
    if (!optionKeys.includes(member.extras[spec.key])) {
      member.extras[spec.key] = optionKeys[0];
    }

    const label = document.createElement("label");
    label.className = "field";

    const span = document.createElement("span");
    span.textContent = spec.label;

    const select = document.createElement("select");
    populateSelect(select, optionKeys, member.extras[spec.key]);
    select.addEventListener("change", () => {
      member.extras[spec.key] = select.value;
      renderDashboard();
    });

    label.append(span, select);
    container.appendChild(label);
  }

  requestAnimationFrame(() => drawer.classList.add("is-open"));
}

function addMemberCard(member) {
  const tpl = document.getElementById("member-card-template");
  const card = tpl.content.firstElementChild.cloneNode(true);
  const titleEl = card.querySelector(".member-title");
  const classSel = card.querySelector(".class-select");
  const subField = card.querySelector(".subclass-field");
  const subSel = card.querySelector(".subclass-select");
  const priSel = card.querySelector(".primary-attr-select");
  const secSel = card.querySelector(".secondary-attr-select");
  const removeBtn = card.querySelector(".remove-btn");

  titleEl.textContent = `Member #${state.members.indexOf(member) + 1}`;

  classSel.replaceChildren(
    ...Object.keys(CLASSES).map((key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = CLASSES[key].label;
      opt.selected = key === member.classKey;
      return opt;
    })
  );

  const syncFields = () => {
    const cls = CLASSES[member.classKey];
    const subKeys = cls.subclasses ? Object.keys(cls.subclasses) : [];

    if (subKeys.length === 0) {
      subField.classList.add("is-hidden");
      member.subclass = "";
    } else {
      subField.classList.remove("is-hidden");
      if (!subKeys.includes(member.subclass)) member.subclass = subKeys[0];
      populateSelect(subSel, subKeys, member.subclass);
    }

    populateSelect(priSel, cls.primaryOptions, member.primaryAttr);
    // Filter secondary options: exclude the currently selected primary attribute
    const filteredSecondary = cls.secondaryOptions.filter((a) => a !== member.primaryAttr);
    populateSelect(secSel, filteredSecondary, member.secondaryAttr);
    // If the old secondary was removed (same as new primary), reset to first valid option
    if (!filteredSecondary.includes(member.secondaryAttr)) {
      member.secondaryAttr = filteredSecondary[0] || "";
      populateSelect(secSel, filteredSecondary, member.secondaryAttr);
    }
    renderExtraSelects(card, member);
  };

  classSel.addEventListener("change", () => {
    const cls = CLASSES[classSel.value];
    member.classKey = classSel.value;
    member.subclass = cls.subclasses ? Object.keys(cls.subclasses)[0] : "";
    member.primaryAttr = cls.primaryOptions[0];
    member.secondaryAttr = cls.secondaryOptions[0];
    member.extras = {};
    syncFields();
    renderDashboard();
  });

  subSel.addEventListener("change", () => { member.subclass = subSel.value; renderDashboard(); });
  priSel.addEventListener("change", () => {
    member.primaryAttr = priSel.value;
    // After primary changes, verify secondary is still valid
    const cls = CLASSES[member.classKey];
    const filteredSecondary = cls.secondaryOptions.filter((a) => a !== member.primaryAttr);
    if (!filteredSecondary.includes(member.secondaryAttr)) {
      member.secondaryAttr = filteredSecondary[0] || "";
    }
    populateSelect(secSel, filteredSecondary, member.secondaryAttr);
    renderDashboard();
  });
  secSel.addEventListener("change", () => { member.secondaryAttr = secSel.value; renderDashboard(); });

  removeBtn.addEventListener("click", () => {
    state.members = state.members.filter((m) => m.id !== member.id);
    card.remove();
    updateMemberNumbers();
    clampFeatCounts();
    renderDashboard();
  });

  syncFields();
  document.getElementById("party-list").appendChild(card);
  requestAnimationFrame(() => card.classList.remove("is-entering"));
}

function updateMemberNumbers() {
  const cards = document.querySelectorAll(".member-card");
  cards.forEach((card) => {
    const titleEl = card.querySelector(".member-title");
    if (titleEl) {
      titleEl.textContent = `Member #${Array.from(cards).indexOf(card) + 1}`;
    }
  });
}

function clampFeatCounts() {
  const partySize = state.members.length;
  for (const featId of Object.keys(state.activeFeats)) {
    if (state.activeFeats[featId] > partySize) {
      state.activeFeats[featId] = partySize;
    }
  }
  // Also update the DOM inputs to reflect clamped values
  const inputs = document.querySelectorAll(".feat-item input[type=number]");
  const feats = document.querySelectorAll(".feat-item");
  feats.forEach((el, i) => {
    if (inputs[i]) {
      inputs[i].value = state.activeFeats[PARTY_FEATS[i]?.id] ?? 0;
    }
  });
}

document.getElementById("add-member-btn").addEventListener("click", () => {
  const member = createMember("fighter");
  state.members.push(member);
  addMemberCard(member);
  updateMemberNumbers();
  clampFeatCounts();
  renderDashboard();
});

// Initialize default 4-person iconic party
renderPartyFeats();
["fighter", "cleric", "rogue", "wizard"].forEach((key) => {
  const m = createMember(key);
  state.members.push(m);
  addMemberCard(m);
});
renderDashboard();
