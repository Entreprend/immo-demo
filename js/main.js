// ---------- SESSION CHATBOT ----------
const SESSION_ID = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);

let prospectData = {
  intention: null,        // 'habiter' | 'investir'
  budget: null,            // nombre
  chambres: null,          // nombre
  arrondissements: [],     // array
  apport: null,            // 'oui' | 'non'
  delai: null,             // string
  prenom: null,
  email: null,
  telephone: null,
  score: null,             // 'chaud' | 'tiede' | 'froid'
  biensVus: [],            // ids des biens vus en modale
  qualified: false
};

// ---------- DONNÉES ----------
const PROPERTIES = [
  {
    id: 1, type: "Appartement", titre: "Haussmannien lumineux",
    arr: "6e arrondissement", surface: 95, chambres: 3,
    prix: 1250000, etage: "4e étage avec ascenseur",
    desc: "Bel appartement haussmannien entièrement rénové. Parquet ancien, moulures, double salon. Cave et gardien.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 2, type: "Appartement", titre: "Studio moderne Marais",
    arr: "3e arrondissement", surface: 32, chambres: 1,
    prix: 320000, etage: "2e étage",
    desc: "Studio entièrement refait à neuf. Cuisine équipée, salle de bain moderne. Idéal investissement locatif.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 3, type: "Maison", titre: "Maison de ville avec jardin",
    arr: "15e arrondissement", surface: 180, chambres: 5,
    prix: 1850000, etage: "3 niveaux",
    desc: "Maison de ville rare à Paris. Grand jardin privatif de 80m², garage, terrasse. Très calme.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 4, type: "Appartement", titre: "2 pièces vue Seine",
    arr: "4e arrondissement", surface: 48, chambres: 1,
    prix: 590000, etage: "3e étage",
    desc: "Appartement avec vue dégagée sur la Seine. Lumineux, calme, parquet. Proche Notre-Dame.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 5, type: "Appartement", titre: "T4 familial Batignolles",
    arr: "17e arrondissement", surface: 88, chambres: 3,
    prix: 780000, etage: "1er étage",
    desc: "Grand appartement familial, proche écoles et square des Batignolles. Double exposition, cave.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 6, type: "Appartement", titre: "Loft Oberkampf",
    arr: "11e arrondissement", surface: 72, chambres: 2,
    prix: 650000, etage: "Dernier étage",
    desc: "Loft atypique dernier étage, verrière, hauteur sous plafond 3,5m. Terrasse privative 15m².",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 7, type: "Appartement", titre: "Studio Montmartre",
    arr: "18e arrondissement", surface: 28, chambres: 1,
    prix: 245000, etage: "3e étage sans ascenseur",
    desc: "Charmant studio dans le vieux Montmartre. Vue dégagée, caractère, idéal premier achat.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 8, type: "Maison", titre: "Villa contemporaine",
    arr: "16e arrondissement", surface: 240, chambres: 6,
    prix: 3200000, etage: "2 niveaux + sous-sol",
    desc: "Villa architecte avec piscine, jardin paysager 200m², domotique complète. Prestations haut de gamme.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 9, type: "Appartement", titre: "T3 calme Nation",
    arr: "12e arrondissement", surface: 65, chambres: 2,
    prix: 530000, etage: "2e étage avec ascenseur",
    desc: "Appartement calme en intérieur d'îlot. Double séjour, cuisine séparée, cave et parking.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 10, type: "Appartement", titre: "Duplex Père Lachaise",
    arr: "20e arrondissement", surface: 82, chambres: 3,
    prix: 620000, etage: "Duplex 4e/5e",
    desc: "Duplex atypique avec mezzanine, vue sur le cimetière du Père Lachaise. Calme, lumineux, cachet.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 11, type: "Appartement", titre: "T2 neuf République",
    arr: "10e arrondissement", surface: 44, chambres: 1,
    prix: 430000, etage: "5e étage avec ascenseur",
    desc: "Appartement neuf livré 2024, normes RE2020, DPE A. Balcon 6m², cave, parking en option.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80&auto=format&fit=crop"
  },
  {
    id: 12, type: "Maison", titre: "Maison bourgeoise Passy",
    arr: "16e arrondissement", surface: 320, chambres: 7,
    prix: 4500000, etage: "3 niveaux + cave",
    desc: "Maison bourgeoise d'exception, jardin arboré 300m², salles de réception, dépendances. Rare sur le marché.",
    dispo: "Disponible",
    photo: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop"
  }
];

const ARRONDISSEMENTS = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  const suffix = n === 1 ? "er" : "e";
  return `${n}${suffix} arrondissement`;
});

function formatPrix(n) {
  return n.toLocaleString("fr-FR") + " €";
}

// ---------- ARRONDISSEMENT SELECTS ----------
function fillArrondissementSelects() {
  const searchArr = document.getElementById("searchArr");
  const estArr = document.getElementById("estArr");
  ARRONDISSEMENTS.forEach((arr) => {
    const opt1 = document.createElement("option");
    opt1.value = arr;
    opt1.textContent = arr.replace(" arrondissement", "");
    searchArr.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = arr;
    opt2.textContent = arr;
    estArr.appendChild(opt2);
  });
}

// ---------- CATALOGUE ----------
const grid = document.getElementById("grid");
const catalogueCount = document.getElementById("catalogueCount");

function buildCard(p) {
  const card = document.createElement("article");
  card.className = "card bien-card";
  card.dataset.cardId = p.id;
  card.innerHTML = `
    <div class="card-photo">
      <img src="${p.photo}" alt="${p.titre}" loading="lazy" />
      <span class="badge">${p.type}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${p.titre}</h3>
      <p class="card-meta">${p.arr} · ${p.surface} m² · ${p.chambres} chambre${p.chambres > 1 ? "s" : ""}</p>
      <p class="card-price">${formatPrix(p.prix)}</p>
      <button class="btn-outline" data-id="${p.id}">Voir le bien</button>
    </div>
  `;
  return card;
}

function updateCatalogueCount(count) {
  catalogueCount.textContent = count === 0
    ? "0 bien trouvé"
    : `${count} bien${count > 1 ? "s" : ""} disponible${count > 1 ? "s" : ""}`;
}

function renderGrid(list) {
  grid.innerHTML = "";
  updateCatalogueCount(list.length);
  if (list.length === 0) {
    grid.innerHTML = '<p class="grid-empty">Aucun bien ne correspond à votre recherche.</p>';
    return;
  }
  list.forEach((p) => grid.appendChild(buildCard(p)));
  applyTiltEffect(grid.querySelectorAll(".bien-card"));
}

// Filtrage avec reflow animé : les cards qui sortent fondent puis sont
// retirées du DOM, les nouvelles apparaissent avec un léger stagger.
function updateGridAnimated(list) {
  const emptyMsg = grid.querySelector(".grid-empty");
  if (emptyMsg) emptyMsg.remove();

  const existingCards = Array.from(grid.querySelectorAll(".bien-card"));
  const newIds = list.map((p) => p.id);
  const existingIds = existingCards.map((c) => Number(c.dataset.cardId));

  const toRemove = existingCards.filter((c) => !newIds.includes(Number(c.dataset.cardId)));
  const toAdd = list.filter((p) => !existingIds.includes(p.id));

  updateCatalogueCount(list.length);

  toRemove.forEach((card) => card.classList.add("hidden"));

  window.setTimeout(() => {
    toRemove.forEach((card) => card.remove());
    if (list.length === 0 && !grid.querySelector(".bien-card")) {
      grid.innerHTML = '<p class="grid-empty">Aucun bien ne correspond à votre recherche.</p>';
    }
  }, 200);

  const newCards = toAdd.map((p) => {
    const card = buildCard(p);
    card.classList.add("hidden");
    grid.appendChild(card);
    return card;
  });

  newCards.forEach((card, i) => {
    window.setTimeout(() => card.classList.remove("hidden"), 20 + i * 50);
  });

  applyTiltEffect(newCards);
}

// ---------- TILT 3D ----------
// Désactivé sur mobile (< 768px) : trop chargé au toucher, pas de vrai hover.
function applyTiltEffect(cards) {
  if (window.innerWidth < 768) return;
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.12)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
      card.style.boxShadow = '';
    });
  });
}

renderGrid(PROPERTIES);

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-id]");
  if (!btn) return;
  const property = PROPERTIES.find((p) => p.id === Number(btn.dataset.id));
  if (property) openModal(property);
});

// ---------- TÉMOIGNAGES ----------
const temoignages = [
  {
    initiale: "S", prenom: "Sophie M.",
    ville: "Paris 6e", note: 5,
    texte: "On cherchait depuis 8 mois. En 3 semaines avec Clé & Pierre on avait signé. Ils connaissent vraiment le marché."
  },
  {
    initiale: "M", prenom: "Marc D.",
    ville: "Paris 12e", note: 5,
    texte: "Budget serré, critères précis. Ils ont trouvé exactement ce que je cherchais. Le suivi jusqu'à la signature était impeccable."
  },
  {
    initiale: "C", prenom: "Camille R.",
    ville: "Paris 16e", note: 5,
    texte: "Agence sérieuse et disponible. Notre agent a négocié 15 000€ en notre faveur. Je recommande sans hésiter."
  },
  {
    initiale: "T", prenom: "Thomas B.",
    ville: "Paris 4e", note: 4,
    texte: "Très bon accompagnement pour mon premier achat. Beaucoup de pédagogie sur les étapes et le financement."
  },
  {
    initiale: "L", prenom: "Leïla K.",
    ville: "Paris 18e", note: 5,
    texte: "J'ai vendu mon appartement en 12 jours au prix demandé. L'estimation était juste, la mise en valeur excellente."
  }
];

function temoignageCardHTML(t) {
  return `
    <div class="temoignage-card">
      <div class="temoignage-top">
        <div class="temoignage-avatar">${t.initiale}</div>
        <div>
          <p class="temoignage-prenom">${t.prenom}</p>
          <p class="temoignage-ville">${t.ville}</p>
        </div>
        <div class="temoignage-etoiles">${"★".repeat(t.note)}${"☆".repeat(5 - t.note)}</div>
      </div>
      <p class="temoignage-texte">"${t.texte}"</p>
    </div>
  `;
}

function renderTemoignages() {
  const track = document.getElementById("temoignages-track");
  const items = temoignages.map(temoignageCardHTML).join("");
  track.innerHTML = items + items;
}

function setupTemoignagesDrag() {
  const track = document.getElementById("temoignages-track");
  const wrap = track.parentElement;
  let isDown = false, startX, scrollLeft;

  wrap.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
    track.style.animationPlayState = "paused";
  });
  document.addEventListener("mouseup", () => {
    isDown = false;
    track.style.animationPlayState = "running";
  });
  wrap.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - wrap.offsetLeft;
    const walk = (x - startX) * 2;
    wrap.scrollLeft = scrollLeft - walk;
  });
}

// ---------- COMPTEURS ANIMÉS ----------
function animateCounter(el, target, suffix, duration = 1500) {
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const heroStatsEl = document.querySelector(".hero-stats");
if (heroStatsEl && "IntersectionObserver" in window) {
  const stats = [
    { selector: ".stat-ans", target: 12, suffix: "" },
    { selector: ".stat-transactions", target: 400, suffix: "" },
    { selector: ".stat-satisfaction", target: 98, suffix: "%" }
  ];

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      stats.forEach(({ selector, target, suffix }) => {
        const el = heroStatsEl.querySelector(selector);
        if (el) animateCounter(el, target, suffix);
      });
      statsObserver.unobserve(heroStatsEl);
    });
  }, { threshold: 0.3 });

  statsObserver.observe(heroStatsEl);
}

// ---------- RECHERCHE ----------
function runSearch(type, budget, arr) {
  const filtered = PROPERTIES.filter((p) => {
    if (type !== "Tous" && p.type !== type) return false;
    if (arr !== "Tous" && p.arr !== arr) return false;
    if (budget > 0 && p.prix > budget) return false;
    return true;
  });

  updateGridAnimated(filtered);
  document.getElementById("biens").scrollIntoView({ behavior: "smooth" });
}

function bindSearchForm(formEl) {
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = formEl.querySelector('[data-role="type"]').value;
    const budget = Number(formEl.querySelector('[data-role="budget"]').value);
    const arr = formEl.querySelector('[data-role="arr"]').value;
    runSearch(type, budget, arr);
  });
}

bindSearchForm(document.getElementById("searchBar"));

// ---------- HERO SLIDER ----------
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;
let sliderInterval;

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = index;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  goToSlide(next);
}

if (slides.length && dots.length) {
  sliderInterval = setInterval(nextSlide, 5000);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      clearInterval(sliderInterval);
      goToSlide(index);
      sliderInterval = setInterval(nextSlide, 5000);
    });
  });

  const heroEl = document.querySelector(".hero");
  heroEl.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
  });
  heroEl.addEventListener("mouseleave", () => {
    sliderInterval = setInterval(nextSlide, 5000);
  });
}

// ---------- MODALE ----------
const modalOverlay = document.getElementById("modalOverlay");
const modalBody = document.getElementById("modalBody");

function openModal(p) {
  if (!prospectData.biensVus.includes(p.id)) {
    prospectData.biensVus.push(p.id);
  }
  modalBody.innerHTML = `
    <div class="modal-photo"><img src="${p.photo}" alt="${p.titre}" /></div>
    <div class="modal-content">
      <span class="badge">${p.type}</span>
      <h3>${p.titre}</h3>
      <p class="card-meta">${p.arr}</p>
      <p class="modal-price">${formatPrix(p.prix)}</p>
      <div class="modal-detail-row"><span>Surface</span><span>${p.surface} m²</span></div>
      <div class="modal-detail-row"><span>Chambres</span><span>${p.chambres}</span></div>
      <div class="modal-detail-row"><span>Étage</span><span>${p.etage}</span></div>
      <div class="modal-detail-row"><span>Disponibilité</span><span>${p.dispo}</span></div>
      <p class="modal-desc">${p.desc}</p>
    </div>
  `;
  modalOverlay.classList.add("open");

  const photoImg = modalBody.querySelector(".modal-photo img");
  photoImg.addEventListener("click", () => openLightbox(p.photo, p.titre));
}

document.getElementById("modalClose").addEventListener("click", () => {
  modalOverlay.classList.remove("open");
});
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalOverlay.classList.remove("open");
    chatPanel.classList.remove("open");
    closeLightbox();
  }
});

// ---------- LIGHTBOX ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ---------- ESTIMATION ----------
const estimationForm = document.getElementById("estimationForm");
const estimationConfirm = document.getElementById("estimationConfirm");

estimationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = estimationForm.querySelector('button[type="submit"]');
  const originalLabel = submitBtn.textContent;
  const payload = {
    type: document.getElementById("estType").value,
    arrondissement: document.getElementById("estArr").value,
    surface: Number(document.getElementById("estSurface").value)
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Envoi…";

  try {
    const res = await fetch("/api/estimation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Request failed " + res.status);

    estimationForm.reset();
    estimationConfirm.textContent = "Merci. Un de nos agents vous contacte sous 24h avec une estimation précise.";
    estimationConfirm.hidden = false;
  } catch (err) {
    estimationConfirm.textContent = "Une erreur est survenue. Réessayez ou écrivez-nous à contact@clepierre.fr.";
    estimationConfirm.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});

// ---------- FAQ ACCORDION ----------
document.querySelectorAll(".faq-question").forEach((q) => {
  q.addEventListener("click", () => {
    const item = q.parentElement;
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.toggle("open");
    q.setAttribute("aria-expanded", isOpen ? "true" : "false");
    answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : null;
  });
});

// ---------- ANIMATIONS AU DÉFILEMENT ----------
function setupScrollReveal() {
  if (!("IntersectionObserver" in window)) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll(
    ".bien-card, .apropos-inner, .estimation-form, .section-title, .temoignage-card, .faq-item, .temoignages-header"
  ).forEach((el) => {
    el.classList.add("animate-hidden");
    revealObserver.observe(el);
  });
}

// ---------- NAV MOBILE ----------
document.getElementById("navBurger").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});

// ---------- CHATBOT ----------
const chatFab = document.getElementById("chatFab");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatSuggestions = document.getElementById("chatSuggestions");

let chatHistory = [];

chatFab.addEventListener("click", () => {
  chatPanel.classList.add("open");
  chatInput.focus();
});
chatClose.addEventListener("click", () => chatPanel.classList.remove("open"));

function addMessage(text, role) {
  const div = document.createElement("div");
  div.className = `chat-msg ${role === "user" ? "chat-msg-user" : "chat-msg-bot"}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

async function sendMessage(question) {
  if (!question) return;

  chatSuggestions?.remove();

  addMessage(question, "user");
  chatHistory.push({ role: "user", content: question });

  const loadingEl = document.createElement("div");
  loadingEl.className = "chat-msg chat-msg-bot chat-msg-loading";
  loadingEl.textContent = "…";
  chatMessages.appendChild(loadingEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: chatHistory,
        sessionId: SESSION_ID,
        prospectData
      })
    });
    const data = await res.json();
    loadingEl.remove();

    if (data?.updateProspect) {
      prospectData = { ...prospectData, ...data.updateProspect };
    }

    const reply = data?.content?.[0]?.text || "Désolé, je n'ai pas pu traiter votre demande. Vous pouvez nous contacter directement à contact@clepierre.fr.";
    addMessage(reply, "bot");
    chatHistory.push({ role: "assistant", content: reply });
  } catch (err) {
    loadingEl.remove();
    addMessage("Une erreur est survenue. Réessayez ou contactez-nous à contact@clepierre.fr.", "bot");
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const question = chatInput.value.trim();
  chatInput.value = "";
  sendMessage(question);
});

chatSuggestions?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chat-suggestion");
  if (!btn) return;
  sendMessage(btn.textContent);
});

// ---------- INIT ----------
fillArrondissementSelects();
renderTemoignages();
setupTemoignagesDrag();
setupScrollReveal();
