const icons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v10.5h-6v-7h-5v7h-6z"/></svg>',
  atlas: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  data: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8.5" ry="3"/><path d="M3.5 5v7c0 1.7 3.8 3 8.5 3 1 0 2-.1 2.9-.2M3.5 12v7c0 1.7 3.8 3 8.5 3 1.7 0 3.3-.2 4.7-.6M20.5 14v7M17 17.5h7"/></svg>',
  library: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H21v17H6.5A2.5 2.5 0 0 0 4 21zM4 4.5v16.5M8 6h9M8 10h8"/></svg>',
  lab: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3M8 15h8"/></svg>',
  therapies: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.2 16.7 8.5-8.5a4 4 0 0 1 5.7 5.7L10 22.3a4 4 0 0 1-5.7-5.6ZM8 13l5.7 5.7M15 6l3-3M19 8h3M14 3V1"/></svg>',
  trials: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M7.5 2v5M16.5 2v5M3 9.5h18M8 14h3M8 17.5h6"/></svg>',
  notebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM8 3v18M2.5 7H5M2.5 12H5M2.5 17H5M11 8h5M11 12h5M11 16h3"/></svg>',
  about: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.3 2.3 0 1 1 3.8 1.7c-1.1 1-1.6 1.3-1.6 2.8M12 17.5h.01"/></svg>',
};

const sections = [
  { id: "home", label: "Home", icon: "home" },
  { id: "cancer-atlas", label: "Cancer Atlas", icon: "atlas" },
  { id: "genomic-data", label: "Genomic Data", icon: "data" },
  { id: "research-library", label: "Research Library", icon: "library" },
  { id: "bioinformatics-lab", label: "Bioinformatics Lab", icon: "lab" },
  { id: "therapeutics", label: "Therapeutics", icon: "therapies" },
  { id: "clinical-trials", label: "Clinical Trials", icon: "trials" },
  { id: "my-research", label: "My Research", icon: "notebook" },
  { id: "about", label: "About OliONCi", icon: "about" },
];

const ewingSections = [
  ["Epidemiology", "Population and incidence information awaits sourced, reviewed content."],
  ["Clinical presentation", "Clinical presentation information awaits sourced, reviewed content."],
  ["Genomics", "Genomic profile information awaits sourced, reviewed content."],
  ["Molecular mechanisms", "Mechanism information awaits sourced, reviewed content."],
  ["Pathways", "Pathway information awaits sourced, reviewed content."],
  ["Treatments", "Treatment information awaits sourced, reviewed content."],
  ["Emerging therapeutic targets", "Target information awaits sourced, reviewed content."],
  ["Research gaps", "Research gap notes have not been added."],
  ["References", "No references have been curated for this profile yet."],
];

const pages = {
  "cancer-atlas": {
    title: "Cancer Atlas",
    eyebrow: "Curated disease profiles",
    description: "A structured home for rare cancer profiles. Each section is designed to keep evidence, context, and references together.",
    content: () => `
      <article class="card content-card searchable-item">
        <div class="content-card-top"><div><h2>Ewing sarcoma</h2><p>Profile scaffold for the platform’s initial cancer of interest. No scientific claims have been added yet.</p></div><span class="card-index" aria-hidden="true">ES</span></div>
        <div class="card-meta"><span class="meta-pill">Profile in progress</span><span class="meta-pill">References not yet curated</span></div>
        <div class="profile-sections">${ewingSections.map(([name, text]) => `<section class="profile-section searchable-item"><h2>${name}</h2><p>${text}</p><span class="status-pill">Awaiting verified sources</span></section>`).join("")}</div>
      </article>
      <p class="disclaimer">Atlas content is a research scaffold, not medical advice. Add claims only alongside traceable sources and review dates.</p>`,
  },
  "genomic-data": {
    title: "Genomic Data",
    eyebrow: "Dataset catalog",
    description: "A searchable catalog schema for genomic and clinical research datasets, with provenance and access conditions kept visible.",
    content: () => `
      <div class="content-grid">${[
        ["Accession ID", "Repository or study identifier"],
        ["Data source", "Repository, institution, or study"],
        ["Sequencing method", "Platform, assay, and processing"],
        ["Sample characteristics", "Cohort context and sample type"],
        ["Publications", "Linked papers and citations"],
        ["Access restrictions", "Consent, controlled access, or other conditions"],
        ["Licensing", "Reuse terms and attribution requirements"],
        ["Analysis status", "Not started, in progress, or reviewed"],
      ].map(([title, detail], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${detail}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="meta-pill">Catalog field · no records</span></div></article>`).join("")}</div>
      <div class="card activity-card spaced-card"><div class="activity-empty"><span class="empty-symbol" aria-hidden="true">⌕</span><strong>No datasets cataloged</strong><span>Dataset records will appear here once a reviewed source and its access conditions are added.</span></div></div>
      <p class="disclaimer">No datasets or accessions are connected. Do not infer data availability from these catalog fields.</p>`,
  },
  "research-library": {
    title: "Research Library",
    eyebrow: "Evidence & notes",
    description: "A place to organize peer-reviewed publications, literature reviews, references, and research notes as the library grows.",
    content: () => `
      <div class="content-grid">${[
        ["Publications", "Curated papers with complete citations, identifiers, and source links."],
        ["Literature reviews", "Synthesis notes with scope, search date, and methods."],
        ["References", "A traceable bibliography for Atlas entries and research work."],
        ["Research notes", "Working summaries with source attribution and review status."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="meta-pill">No records yet</span></div></article>`).join("")}</div>
      <div class="card activity-card spaced-card"><div class="activity-empty"><span class="empty-symbol" aria-hidden="true">≡</span><strong>Your library is ready to be curated</strong><span>No publications, reviews, or references have been added. Nothing here is presented as an existing source.</span></div></div>`,
  },
  "bioinformatics-lab": {
    title: "Bioinformatics Lab",
    eyebrow: "Analysis workbench",
    description: "Planned analysis modules are shown as placeholders only. No pipeline, input dataset, or computation is currently connected.",
    content: () => `
      <div class="content-grid">${[
        ["Gene expression analysis", "Expression matrices, differential analysis, and visual summaries."],
        ["Variant analysis", "Variant annotation, filtering, and evidence review."],
        ["Gene fusion analysis", "Fusion detection review and supporting evidence."],
        ["Pathway analysis", "Pathway enrichment and gene-set exploration."],
        ["Protein structure", "Structure visualization and in-silico exploration."],
        ["Survival analysis", "Cohort-aware outcomes analysis, subject to data access."],
        ["Multi-omics integration", "Cross-modal analysis with provenance and QC."],
        ["Machine learning", "Reproducible model exploration and validation."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="status-pill">Planned · not connected</span></div></article>`).join("")}</div>
      <p class="disclaimer">Analysis will require documented methods, versioned inputs, and appropriate dataset permissions before results can be generated.</p>`,
  },
  therapeutics: {
    title: "Therapeutics",
    eyebrow: "Treatment evidence",
    description: "A structured view for approved treatments, experimental therapies, molecular targets, and the evidence behind each entry.",
    content: () => `
      <div class="content-grid">${[
        ["Approved treatments", "Treatment records with indication, source, and review date."],
        ["Experimental therapies", "Investigational approaches linked to traceable evidence."],
        ["Molecular targets", "Target context and evidence level, with source citations."],
        ["Evidence levels", "A transparent rubric to distinguish evidence types and limitations."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="meta-pill">No entries</span><span class="meta-pill">Evidence not assessed</span></div></article>`).join("")}</div>
      <p class="disclaimer">No treatment recommendations or evidence assessments are available in this prototype. This section is not intended to guide care.</p>`,
  },
  "clinical-trials": {
    title: "Clinical Trials",
    eyebrow: "Trial information",
    description: "A future catalog for trial identifiers, recruitment status, eligibility criteria, locations, and direct source links.",
    content: () => `
      <div class="content-grid">${[
        ["Trial identifiers", "Registry identifiers and direct registry source links."],
        ["Recruitment status", "Status as reported by the source and date last checked."],
        ["Eligibility criteria", "Source-linked inclusion and exclusion criteria."],
        ["Locations", "Study locations as listed by the trial registry."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="meta-pill">No trial records</span></div></article>`).join("")}</div>
      <div class="card activity-card spaced-card"><div class="activity-empty"><span class="empty-symbol" aria-hidden="true">＋</span><strong>No trial registry is connected</strong><span>Trial status and eligibility have not been checked against an external registry.</span></div></div>
      <p class="disclaimer">This is not a trial-matching service. Always verify current trial details with the registry and study team.</p>`,
  },
  "my-research": {
    title: "My Research",
    eyebrow: "Private laboratory notebook",
    description: "A planned notebook structure for hypotheses, methods, datasets, results, figures, limitations, and next steps.",
    content: () => `
      <div class="content-grid">${[
        ["Hypotheses", "Question, rationale, and what would challenge the hypothesis."],
        ["Experimental methodology", "Methods, parameters, software versions, and reproducibility notes."],
        ["Datasets", "Source, accession, access conditions, and selected samples."],
        ["Analysis results", "Findings tied to an analysis run and its inputs."],
        ["Figures", "Figure files, captions, and provenance."],
        ["Limitations", "Uncertainty, caveats, and known constraints."],
        ["Future directions", "Open questions and proposed next steps."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div><div class="card-meta"><span class="meta-pill">Notebook section</span></div></article>`).join("")}</div>
      <div class="card activity-card spaced-card"><div class="activity-empty"><span class="empty-symbol" aria-hidden="true">✎</span><strong>No research notes yet</strong><span>Notebook entry creation and persistence will be added after secure storage is designed.</span></div></div>
      <p class="disclaimer">Prototype only: this page does not save notes, authenticate users, or provide secure storage. Do not enter patient-identifiable, confidential, or sensitive genetic data.</p>`,
  },
  about: {
    title: "About OliONCi",
    eyebrow: "Purpose & principles",
    description: "A research workspace intended to support careful, traceable work on rare cancer genomics and bioinformatics, beginning with Ewing sarcoma.",
    content: () => `
      <div class="content-grid">${[
        ["Mission", "Organize rare cancer research knowledge in a clear, structured, and source-aware workspace."],
        ["Inspiration", "OliONCi is named in honor of a personal connection to the rare cancer research community."],
        ["Scientific integrity", "Separate sourced evidence from hypotheses, show uncertainty, and never invent records or findings."],
        ["Genetic privacy", "Respect consent, minimize sensitive data, and design secure access controls before collecting research data."],
        ["Research principles", "Prioritize reproducibility, provenance, careful interpretation, and transparent limitations."],
        ["Future sister platform", "The modular structure can support EliGENi, a future platform for rare genetic diseases, without conflating its scope with OliONCi."],
      ].map(([title, text], i) => `<article class="card content-card searchable-item"><div class="content-card-top"><div><h2>${title}</h2><p>${text}</p></div><span class="card-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></div></article>`).join("")}</div>
      <div class="card about-callout"><img src="assets/olionci-logo.png" alt=""><p>OliONCi is an early, local interface prototype. It has no account system, connected database, bioinformatics pipeline, or secure storage. Future integrations should preserve source provenance, access controls, and the distinction between research information and clinical guidance.</p></div>`,
  },
};

function pageHeading(eyebrow, title, description, extra = "") {
  return `<div class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="page-description">${description}</p></div>${extra}</div>`;
}

function homePage() {
  return `
    ${pageHeading("Rare cancer genomics · Research workspace", "Research, with clarity.", "A thoughtful workspace for organizing rare cancer evidence, genomic data, and reproducible analysis.", '<span class="date-label">OliONCi · Early prototype</span>')}
    <div class="dashboard-grid">
      <section class="card hero-card" aria-labelledby="welcome-title">
        <div class="hero-copy">
          <span class="hero-tag">A space for discovery</span>
          <h2 id="welcome-title">Every rare cancer deserves careful attention.</h2>
          <p>OliONCi brings disease profiles, datasets, literature, and analysis into one considered research workspace.</p>
          <a class="primary-button" href="#cancer-atlas">Explore the Cancer Atlas <span class="button-arrow" aria-hidden="true">→</span></a>
        </div>
        <div class="hero-art" aria-hidden="true"><img src="assets/olionci-logo.png" alt=""></div>
      </section>
      <section class="card focus-card" aria-labelledby="focus-title">
        <div class="focus-top"><span class="focus-title" id="focus-title">Initial research focus</span><span class="focus-badge">Profile scaffold</span></div>
        <h3>Ewing sarcoma</h3>
        <p class="focus-subtitle">The first cancer profile in the OliONCi Atlas.</p>
        <div class="focus-divider"></div>
        <div class="focus-row"><span>Profile status</span><strong>Content not yet curated</strong></div>
        <div class="focus-divider"></div>
        <div class="focus-row"><span>Sources</span><strong>None added</strong></div>
        <div class="focus-divider"></div>
        <a class="text-link" href="#cancer-atlas">Open profile <span aria-hidden="true">→</span></a>
      </section>
    </div>
    <section aria-label="Workspace status">
      <div class="stats-grid">
        <article class="card stat-card"><div class="stat-label"><span class="stat-dot"></span>Dataset catalog</div><div class="stat-value">Not connected</div></article>
        <article class="card stat-card"><div class="stat-label"><span class="stat-dot"></span>Research library</div><div class="stat-value">No entries</div></article>
        <article class="card stat-card"><div class="stat-label"><span class="stat-dot"></span>Analysis tools</div><div class="stat-value">Planned</div></article>
        <article class="card stat-card"><div class="stat-label"><span class="stat-dot"></span>Workspace access</div><div class="stat-value">Prototype <span>· no sign-in</span></div></article>
      </div>
    </section>
    <div class="home-lower">
      <section class="card activity-card" aria-labelledby="activity-title">
        <div class="section-header"><div><h2 class="section-title" id="activity-title">Research activity</h2><p class="section-note">Your recent work, once the notebook is connected.</p></div></div>
        <div class="activity-empty"><span class="empty-symbol" aria-hidden="true">⌁</span><strong>No activity to show</strong><span>Research records and recent activity have not been added to this prototype.</span></div>
      </section>
      <section class="card principles-card" aria-labelledby="principles-title">
        <h2 class="section-title" id="principles-title">Built on careful research</h2>
        <p class="section-note">Principles for a trustworthy resource.</p>
        <div class="principle-list">
          <div class="principle-item"><span class="principle-check" aria-hidden="true">✓</span><span>Evidence should always be traceable to its source.</span></div>
          <div class="principle-item"><span class="principle-check" aria-hidden="true">✓</span><span>Research context is not a clinical recommendation.</span></div>
          <div class="principle-item"><span class="principle-check" aria-hidden="true">✓</span><span>Privacy and consent come before data integration.</span></div>
        </div>
      </section>
    </div>
    <p class="disclaimer">This local prototype contains no curated scientific findings, publications, genomic datasets, treatment records, or trial listings. It is not for clinical decision-making.</p>`;
}

const nav = document.querySelector("#primary-nav");
const main = document.querySelector("#main-content");
const breadcrumb = document.querySelector("#breadcrumb-current");
const searchInput = document.querySelector("#section-search");
const sidebar = document.querySelector("#sidebar");
const menuButton = document.querySelector("#mobile-menu");
const searchLabel = document.querySelector(".global-search");
const searchToggle = document.querySelector("#mobile-search-toggle");

nav.innerHTML = sections.map(({ id, label, icon }) => `
  <a class="nav-link" href="#${id}" data-page="${id}">
    <span class="nav-icon">${icons[icon]}</span><span>${label}</span>
  </a>`).join("");

function renderPage() {
  const requestedId = window.location.hash.slice(1);
  const id = sections.some((section) => section.id === requestedId) ? requestedId : "home";
  const section = sections.find((item) => item.id === id);

  main.innerHTML = id === "home"
    ? homePage()
    : pageHeading(pages[id].eyebrow, pages[id].title, pages[id].description) + pages[id].content() + '<p class="filter-empty" role="status">No matching items in this section.</p>';

  nav.querySelectorAll(".nav-link").forEach((link) => {
    if (link.dataset.page === id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  breadcrumb.textContent = section.label;
  document.title = `${section.label} · OliONCi`;
  searchInput.value = "";
  searchInput.placeholder = id === "home" ? "Search this section" : `Search ${section.label}`;
  searchLabel.classList.remove("is-open");
  searchToggle.setAttribute("aria-expanded", "false");
  searchToggle.setAttribute("aria-label", "Open section search");
  filterContent("");
  sidebar.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

function filterContent(query) {
  const normalized = query.trim().toLocaleLowerCase();
  const items = main.querySelectorAll(".searchable-item");
  let visibleItems = 0;
  items.forEach((item) => {
    const matches = item.textContent.toLocaleLowerCase().includes(normalized);
    item.hidden = !matches;
    if (matches) visibleItems += 1;
  });
  const emptyMessage = main.querySelector(".filter-empty");
  if (emptyMessage) emptyMessage.classList.toggle("is-visible", normalized.length > 0 && visibleItems === 0);
}

window.addEventListener("hashchange", renderPage);
searchInput.addEventListener("input", () => filterContent(searchInput.value));
menuButton.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
searchToggle.addEventListener("click", () => {
  const isOpen = searchLabel.classList.toggle("is-open");
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle.setAttribute("aria-label", isOpen ? "Close section search" : "Open section search");
  if (isOpen) searchInput.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    event.preventDefault();
    if (window.matchMedia("(max-width: 620px)").matches && !searchLabel.classList.contains("is-open")) {
      searchLabel.classList.add("is-open");
      searchToggle.setAttribute("aria-expanded", "true");
      searchToggle.setAttribute("aria-label", "Close section search");
    }
    searchInput.focus();
  }
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    sidebar.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.focus();
  }
  if (event.key === "Escape" && searchLabel.classList.contains("is-open")) {
    searchLabel.classList.remove("is-open");
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.setAttribute("aria-label", "Open section search");
    searchToggle.focus();
  }
});

renderPage();
