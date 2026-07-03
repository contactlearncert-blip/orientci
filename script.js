/* =========================================================
   ORIENTCI — SCRIPT.JS (v2)
   1) Données (établissements, bourses)
   2) Rendu des cartes universités (accordéon + image/monogramme)
   3) Filtres par ville + recherche texte
   4) Rendu des cartes bourses
   5) Menu mobile + statistiques du hero
   ========================================================= */

/* ---------- 1) DONNÉES ---------- */

// Chaque établissement a une ville, un site officiel, éventuellement une
// photo réelle tirée de son site officiel (quand elle a pu être récupérée),
// sinon un "monogramme" (initiales sur fond dégradé) sert d'identité visuelle.
const SCHOOLS = [
  {
    name: "Université Félix Houphouët-Boigny (UFHB)",
    city: "Abidjan",
    website: "https://w.univ-fhb.edu.ci/",
    image: "https://w.univ-fhb.edu.ci/wp-content/uploads/2026/06/DSC_4843-1024x683.jpg",
    monogram: "UFHB",
    hue: "linear-gradient(135deg,#C24A05,#7A2E06)",
    filieres: [
      { nom: "Droit et Sciences Politiques", serie: "A, B, C, D", debouches: "Avocat, Notaire, Juriste d'entreprise, Magistrat, Conseiller juridique", salaire: "350 000 - 1 200 000 FCFA/mois" },
      { nom: "Sciences Économiques et Gestion", serie: "C, D, A, B", debouches: "Analyste financier, Contrôleur de gestion, Chargé de clientèle, Manager", salaire: "300 000 - 900 000 FCFA/mois" },
      { nom: "Langues, Littératures et Civilisations", serie: "A, B, D", debouches: "Enseignant, Traducteur, Journaliste, Chargé de communication", salaire: "250 000 - 600 000 FCFA/mois" },
      { nom: "Sciences de la Nature (Biologie, Géologie)", serie: "C, D", debouches: "Biologiste, Géologue, Expert environnement, Chercheur", salaire: "350 000 - 800 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Nangui Abrogoua (UNA)",
    city: "Abidjan",
    website: "https://www.univ-na.ci/",
    image: null,
    monogram: "UNA",
    hue: "linear-gradient(135deg,#14603F,#0B3323)",
    filieres: [
      { nom: "Sciences et Gestion de l'Environnement", serie: "C, D", debouches: "Expert en environnement, Gestionnaire des déchets, Spécialiste en eau", salaire: "300 000 - 750 000 FCFA/mois" },
      { nom: "Sciences et Technologies des Aliments", serie: "C, D", debouches: "Ingénieur agroalimentaire, Contrôleur qualité, Responsable production", salaire: "350 000 - 800 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Alassane Ouattara",
    city: "Bouaké",
    website: "https://univ-ao.edu.ci/",
    image: "https://i0.wp.com/univ-ao.edu.ci/wp-content/uploads/2025/11/uao_DJI_0285.jpg?ssl=1",
    monogram: "UAO",
    hue: "linear-gradient(135deg,#E85D0A,#A83C06)",
    filieres: [
      { nom: "Communication et Médias", serie: "A, B, D", debouches: "Journaliste, Community Manager, Chargé de communication", salaire: "250 000 - 600 000 FCFA/mois" },
      { nom: "Sciences Économiques", serie: "C, D, A, B", debouches: "Économiste, Chef de projet, Spécialiste en microfinance", salaire: "300 000 - 800 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Jean Lorougnon Guédé (UJLoG)",
    city: "Daloa",
    website: "https://ujlog.edu.ci/",
    image: null,
    monogram: "UJLoG",
    hue: "linear-gradient(135deg,#3E6B2E,#1F3D16)",
    filieres: [
      { nom: "Agroforesterie", serie: "C, D", debouches: "Ingénieur agronome, Gestionnaire de parcs, Expert en agroforesterie", salaire: "350 000 - 750 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Péléforo Gon Coulibaly",
    city: "Korhogo",
    website: "https://univ-pgc.edu.ci/",
    image: null,
    monogram: "UPGC",
    hue: "linear-gradient(135deg,#8A5A1F,#4A2F0F)",
    filieres: [
      { nom: "Sciences Sociales", serie: "A, B", debouches: "Sociologue, Chef de projet développement communautaire", salaire: "280 000 - 650 000 FCFA/mois" }
    ]
  },
  {
    name: "Université de Man",
    city: "Man",
    website: "https://univ-man.edu.ci/",
    image: null,
    monogram: "U-MAN",
    hue: "linear-gradient(135deg,#2E5C6B,#16303A)",
    filieres: [
      { nom: "Sciences Géologiques et Minières", serie: "C, D", debouches: "Ingénieur des mines, Géologue, Expert en exploration", salaire: "400 000 - 1 000 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Polytechnique de San-Pedro",
    city: "San-Pedro",
    website: "https://usp.edu.ci/",
    image: "https://usp.edu.ci/media/imagedaccueil/Collation_001.jpg",
    monogram: "USP",
    hue: "linear-gradient(135deg,#0F6B5C,#0A362E)",
    filieres: [
      { nom: "Sciences et Technologies de la Mer", serie: "C, D", debouches: "Océanographe, Gestionnaire des ressources halieutiques", salaire: "350 000 - 800 000 FCFA/mois" }
    ]
  },
  {
    name: "Université Virtuelle de Côte d'Ivoire (UVCI)",
    city: "En ligne",
    website: "https://uvci.edu.ci/",
    image: null,
    monogram: "UVCI",
    hue: "linear-gradient(135deg,#5B3E8A,#2E1F4A)",
    filieres: [
      { nom: "Informatique et Sciences du Numérique", serie: "C, D", debouches: "Développeur web, Data Scientist, Expert en cybersécurité", salaire: "350 000 - 1 200 000 FCFA/mois" }
    ]
  },
  {
    name: "INP-HB",
    city: "Yamoussoukro",
    website: "https://inphb.edu.ci/",
    image: "https://inphb.edu.ci/wp-content/uploads/2026/05/346351-scaled.jpg",
    monogram: "INP-HB",
    hue: "linear-gradient(135deg,#0B4A8F,#082C54)",
    filieres: [
      { nom: "Cycle Ingénieur (toutes spécialités)", serie: "C, D (ou classes préparatoires)", debouches: "Ingénieur (Mines, BTP, Informatique, Agronomie), Chef de projet", salaire: "450 000 - 1 500 000 FCFA/mois" },
      { nom: "Cycle Supérieur de Commerce", serie: "A, B, C, D", debouches: "Manager, Auditeur, Analyste financier", salaire: "400 000 - 1 200 000 FCFA/mois" }
    ]
  },
  {
    name: "HETEC",
    city: "Abidjan",
    website: "https://www.groupehetec.net/",
    image: null,
    monogram: "HETEC",
    hue: "linear-gradient(135deg,#A8380F,#5E1E08)",
    filieres: [
      { nom: "Informatique et Technologies", serie: "C, D", debouches: "Développeur, Administrateur réseau, Chef de projet IT", salaire: "350 000 - 1 000 000 FCFA/mois" },
      { nom: "Commerce et Management", serie: "A, B, C, D", debouches: "Commercial, Responsable marketing, Directeur commercial", salaire: "300 000 - 900 000 FCFA/mois" }
    ]
  },
  {
    name: "AGITEL-Formation",
    city: "Abidjan",
    website: "https://www.agitel-formation.net/site/",
    image: null,
    monogram: "AGITEL",
    hue: "linear-gradient(135deg,#1F5C7A,#0E2F3F)",
    filieres: [
      { nom: "Ingénierie Informatique", serie: "C, D", debouches: "Ingénieur logiciel, Expert base de données, Architecte système", salaire: "400 000 - 1 200 000 FCFA/mois" }
    ]
  },
  {
    name: "AIBS",
    city: "Abidjan",
    website: "https://www.atlantique-ibs.net/",
    image: null,
    monogram: "AIBS",
    hue: "linear-gradient(135deg,#6B4A14,#3A280B)",
    filieres: [
      { nom: "Finance et Comptabilité", serie: "A, B, C, D", debouches: "Analyste financier, Auditeur, Expert-comptable", salaire: "350 000 - 1 000 000 FCFA/mois" }
    ]
  }
];

// Chaque bourse a une description, des conditions et un montant.
const SCHOLARSHIPS = [
  {
    flag: "🇨🇮",
    name: "Bourse du Gouvernement Ivoirien",
    org: "Ministère de l'Enseignement Supérieur",
    desc: "Programme national de bourses d'études pour les étudiants ivoiriens, couvrant les frais de scolarité et une allocation mensuelle.",
    conditions: [
      "Être de nationalité ivoirienne",
      "Avoir un baccalauréat avec mention (Assez Bien ou Bien)",
      "S'inscrire dans une université ou grande école publique"
    ],
    amount: "Scolarité couverte + 50 000 - 100 000 FCFA/mois",
    link: "https://www.enseignement.gouv.ci/"
  },
  {
    flag: "🌍",
    name: "Bourse de la CEDEAO",
    org: "Communauté Économique des États de l'Afrique de l'Ouest",
    desc: "Programme régional destiné aux étudiants ressortissants des États membres.",
    conditions: [
      "Être ressortissant d'un pays membre de la CEDEAO",
      "Baccalauréat avec mention",
      "Être inscrit dans une université d'un pays membre"
    ],
    amount: "Scolarité couverte + 500 - 1 000 USD/mois",
    link: "https://www.ecowas.int/"
  },
  {
    flag: "🇫🇷",
    name: "Bourse d'Excellence Eiffel",
    org: "Gouvernement français",
    desc: "Programme d'excellence pour les étudiants étrangers, couvrant les frais de scolarité et une allocation.",
    conditions: [
      "Niveau Licence ou Master",
      "Dossier académique exceptionnel",
      "Projet professionnel solide"
    ],
    amount: "Scolarité couverte + 1 000 - 1 500 €/mois",
    link: "https://www.campusfrance.org/fr/eiffel"
  },
  {
    flag: "🇨🇦",
    name: "Bourse du Gouvernement Canadien",
    org: "Gouvernement du Canada",
    desc: "Programme de bourses pour étudiants internationaux (études, recherche).",
    conditions: [
      "Être inscrit dans une université canadienne",
      "Résultats académiques excellents",
      "Projet de recherche ou d'études"
    ],
    amount: "Montant variable selon le programme",
    link: "https://www.educanada.ca/"
  },
  {
    flag: "🇪🇺",
    name: "Erasmus+",
    org: "Union européenne",
    desc: "Programme d'échange et de mobilité pour étudiants.",
    conditions: [
      "Être inscrit dans une université partenaire",
      "Avoir un bon niveau académique",
      "Motivation pour étudier à l'étranger"
    ],
    amount: "Bourse de mobilité : 500 - 800 €/mois",
    link: "https://erasmus-plus.ec.europa.eu/"
  },
  {
    flag: "🇨🇳",
    name: "Bourse du Gouvernement Chinois (CSC)",
    org: "China Scholarship Council",
    desc: "Programme complet pour études en Chine (Langue, Licence, Master, Doctorat).",
    conditions: [
      "Être de nationalité étrangère",
      "Avoir un bon dossier académique",
      "Satisfaire aux conditions d'âge (18-35 ans)"
    ],
    amount: "Scolarité couverte + 1 500 - 3 000 ¥/mois",
    link: "https://www.campuschina.org/"
  },
  {
    flag: "🇫🇷",
    name: "Bourse AUF",
    org: "Agence Universitaire de la Francophonie",
    desc: "Programme pour étudiants francophones.",
    conditions: [
      "Être ressortissant d'un pays francophone",
      "Baccalauréat ou diplôme équivalent",
      "Inscription dans une université membre de l'AUF"
    ],
    amount: "Montant variable selon le programme",
    link: "https://www.auf.org/"
  }
];

/* ---------- 2) UNIVERSITÉS : rendu des cartes (accordéon) ---------- */

const schoolsGrid = document.getElementById("schools-grid");
const filtersContainer = document.getElementById("city-filters");
const searchInput = document.getElementById("school-search");

let activeCity = "Toutes";
let searchTerm = "";

function externalLinkIcon() {
  return `<svg viewBox="0 0 12 12" fill="none"><path d="M4 8L8 4M8 4H4.8M8 4V7.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// Construit une carte HTML pour un établissement (image/monogramme + accordéon fermé)
function renderSchoolCard(school, index) {
  const mediaHTML = school.image
    ? `<div class="school-media" style="background-image:url('${school.image}')">
         <span class="school-city-badge">${school.city}</span>
       </div>`
    : `<div class="school-media is-monogram" style="background:${school.hue}">
         <span class="school-city-badge">${school.city}</span>
         <span class="school-monogram">${school.monogram}</span>
       </div>`;

  const filieresHTML = school.filieres.map(f => `
    <div class="filiere">
      <p class="filiere-name">${f.nom}</p>
      <div class="filiere-meta">
        <span><strong>Série requise :</strong><span class="badge-serie">Bac ${f.serie}</span></span>
        <span><strong>Débouchés :</strong> ${f.debouches}</span>
        <span><strong>Salaire moyen :</strong> <span class="salaire">${f.salaire}</span></span>
      </div>
    </div>
  `).join("");

  const count = school.filieres.length;
  const countLabel = count > 1 ? `${count} filières` : `${count} filière`;

  return `
    <article class="school-card" data-index="${index}">
      ${mediaHTML}
      <div class="school-body">
        <h3 class="school-name">${school.name}</h3>
        <div class="school-summary">
          <span class="school-count">${countLabel}</span>
          <span>recensée${count > 1 ? "s" : ""} sur OrientCI</span>
        </div>
        <div class="school-actions">
          <button class="toggle-filieres" data-toggle="${index}" aria-expanded="false">
            Voir les filières <span class="chev"></span>
          </button>
          <a class="official-link" href="${school.website}" target="_blank" rel="noopener">
            Site officiel ${externalLinkIcon()}
          </a>
        </div>
      </div>
      <div class="filieres-panel" id="panel-${index}">
        <div class="filieres-list">${filieresHTML}</div>
      </div>
    </article>
  `;
}

// Un établissement correspond à la recherche si le texte apparaît dans son nom,
// le nom d'une filière ou l'un de ses débouchés.
function matchesSearch(school, term) {
  if (!term) return true;
  const haystack = [
    school.name,
    ...school.filieres.map(f => `${f.nom} ${f.debouches}`)
  ].join(" ").toLowerCase();
  return haystack.includes(term);
}

function renderSchools() {
  const term = searchTerm.trim().toLowerCase();
  const filtered = SCHOOLS
    .map((s, i) => ({ school: s, index: i }))
    .filter(({ school }) => (activeCity === "Toutes" || school.city === activeCity) && matchesSearch(school, term));

  schoolsGrid.innerHTML = filtered.length
    ? filtered.map(({ school, index }) => renderSchoolCard(school, index)).join("")
    : `<p class="empty-state">Aucun établissement ne correspond à ta recherche pour le moment.</p>`;

  attachCardListeners();
}

// Ouvre/ferme le panneau de filières d'une carte au clic (accordéon)
function attachCardListeners() {
  schoolsGrid.querySelectorAll(".toggle-filieres").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".school-card");
      const isOpen = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

// Construit les boutons de filtre à partir des villes réellement présentes dans les données
function renderFilters() {
  const cities = ["Toutes", ...new Set(SCHOOLS.map(s => s.city))];

  filtersContainer.innerHTML = cities.map(city => `
    <button class="filter-btn${city === activeCity ? " is-active" : ""}" data-city="${city}">
      ${city}
    </button>
  `).join("");

  filtersContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    activeCity = btn.dataset.city;
    filtersContainer.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("is-active", b.dataset.city === activeCity);
    });
    renderSchools();
  });
}

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderSchools();
});

/* ---------- 3) BOURSES : rendu ---------- */

const scholarshipsGrid = document.getElementById("scholarships-grid");

function renderScholarshipCard(s) {
  const conditionsHTML = s.conditions.map(c => `<li>${c}</li>`).join("");

  return `
    <article class="scholarship-card">
      <div class="scholarship-head">
        <span class="scholarship-flag" aria-hidden="true">${s.flag}</span>
        <div>
          <h3 class="scholarship-name">${s.name}</h3>
          <p class="scholarship-org">${s.org}</p>
        </div>
      </div>

      <p class="scholarship-desc">${s.desc}</p>

      <div>
        <p class="scholarship-block-title">Conditions</p>
        <ul class="scholarship-conditions">${conditionsHTML}</ul>
      </div>

      <p class="scholarship-amount">${s.amount}</p>

      <a href="${s.link}" class="scholarship-more" target="_blank" rel="noopener">En savoir plus →</a>
    </article>
  `;
}

function renderScholarships() {
  scholarshipsGrid.innerHTML = SCHOLARSHIPS.map(renderScholarshipCard).join("");
}

/* ---------- 4) STATISTIQUES DU HERO ---------- */

function renderStats() {
  const totalFilieres = SCHOOLS.reduce((sum, s) => sum + s.filieres.length, 0);
  document.getElementById("stat-schools").textContent = SCHOOLS.length;
  document.getElementById("stat-filieres").textContent = totalFilieres;
  document.getElementById("stat-scholarships").textContent = SCHOLARSHIPS.length;
}

/* ---------- 5) MENU MOBILE ---------- */

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    mainNav.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- INITIALISATION ---------- */

renderFilters();
renderSchools();
renderScholarships();
renderStats();
