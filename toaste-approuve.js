const PRESTATIONS = [
  {
    id: "mariage",
    tag: "Le grand jour",
    cls: "cv-mariage",
    title: "Mariage",
    desc: "Du cocktail au dessert de rêve, on casse les codes du mariage classique, sans jamais casser l'ambiance.",
    icon: "◆",
  },
  {
    id: "pro",
    tag: "Pour les pros",
    cls: "cv-pro",
    title: "Professionnels",
    desc: "Cocktail d'entreprise, séminaire, lancement, plateaux-repas. 55+ marques nous font déjà confiance.",
    icon: "◇",
  },
  {
    id: "particulier",
    tag: "Chez vous",
    cls: "cv-particulier",
    title: "Particuliers",
    desc: "Anniversaire, baptême, repas de famille. Toasté s'invite chez vous, vous profitez de vos invités.",
    icon: "✦",
  },
];

const ETABS = [
  {
    id: "cantine",
    cls: "cv-v1",
    name: "La Cantine",
    city: "Monts d'Or · Saint-Romain",
    open: true,
    desc: "Le restaurant de la maison, dans les Monts d'Or. Menu qui change chaque semaine, soirs dès 17h jeu-ven-sam.",
    icon: "◉",
  },
  {
    id: "danse",
    cls: "cv-v2",
    name: "Maison de la Danse",
    city: "Lyon 8e · Monplaisir",
    open: false,
    desc: "Le point de restauration Toasté au sein de la Maison de la Danse. Bar et bouchées les soirs de spectacle.",
    icon: "♬",
  },
  {
    id: "oullins",
    cls: "cv-v3",
    name: "Oullins Food Corner",
    city: "Oullins-Pierre-Bénite",
    open: true,
    desc: "Le nouveau labo & comptoir Toasté. Restauration rapide de qualité, sur place ou à emporter.",
    icon: "▣",
  },
];

const ACTUS = [
  {
    cat: "À la une",
    hot: true,
    cls: "cv-v1",
    title: "La Cantine ouvre désormais dès 17h les jeudis, vendredis & samedis",
    excerpt: "On prolonge le plaisir : apéro, planches et plats à partager en mode bistrot du soir, trois jours par semaine.",
    meta: "28 mai 2026 · 3 min",
  },
  {
    cat: "Toasté",
    cls: "cv-v3",
    title: "Ouverture du Food Corner d'Oullins",
    excerpt: "Toasté pose ses valises à Oullins : un labo tout neuf et un comptoir ouvert au public.",
    meta: "20 mai 2026 · 4 min",
  },
  {
    cat: "Engagements",
    cls: "cv-v2",
    title: "Vers des cocktails plus responsables",
    excerpt: "Local, de saison, zéro déchet plastique : nos engagements 2026 en détail.",
    meta: "12 mai 2026 · 5 min",
  },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.offsetTop - 64, behavior: "smooth" });
}

function createToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="ic">✓</span>
    <div><b>${message}</b><div style="font-size:11px;color:var(--muted);margin-top:2px">Maquette — action simulée</div></div>
  `;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function renderHeader() {
  return `
    <header id="site-header">
      <div class="hd-inner">
        <div class="brand" data-scroll-top>
          <span class="wm serif">toasté<span class="dot">.</span></span>
          <span class="sub">&amp; APPROUVÉ</span>
        </div>
        <nav class="menu">
          <div class="nav-item">
            <button class="nav-link" data-scroll-id="prestations">
              Nos prestations <span class="car">▾</span>
            </button>
            <div class="dropdown">
              ${PRESTATIONS.map(
                (p) => `
                  <div class="dd-item" data-scroll-id="prestations">
                    <div class="dd-ic">${p.icon}</div>
                    <div class="dd-tx"><b>${p.title}</b><span>${p.tag}</span></div>
                    <div class="dd-arr">→</div>
                  </div>
                `
              ).join("")}
            </div>
          </div>

          <div class="nav-item">
            <button class="nav-link" data-scroll-id="etablissements">
              Nos établissements <span class="car">▾</span>
            </button>
            <div class="dropdown" style="min-width:340px">
              ${ETABS.map(
                (e) => `
                  <div class="dd-item">
                    <div class="dd-ic">${e.icon}</div>
                    <div class="dd-tx"><b>${e.name}</b><span>${e.city}</span></div>
                    <div class="dd-actions">
                      <span class="dd-mini" data-toast="Réservation — ${e.name}">Réserver</span>
                      <span class="dd-mini" data-toast="Menu — ${e.name}">Menu</span>
                    </div>
                  </div>
                `
              ).join("")}
            </div>
          </div>

          <button class="nav-link" data-scroll-id="actus">Nos actus</button>
          <a class="nav-link" href="https://digifactory.fr" target="_blank" rel="noopener">La boutique <span class="ext">↗</span></a>
          <button class="nav-link" data-scroll-id="contact">Contact</button>
        </nav>
        <button class="hd-cta" data-scroll-id="contact">Demander un devis</button>
      </div>
    </header>
  `;
}

function renderHero() {
  return `
    <section class="hero in" id="hero">
      <div class="container">
        <div class="hero-eyebrow">Traiteur · Restaurant · Lyon</div>
        <h1>
          <span class="line"><span>Toastez,</span></span>
          <span class="line"><span>vous <em>approuverez.</em></span></span>
        </h1>
        <p class="hero-sub">
          Le traiteur lyonnais qui <b>casse les codes</b> &amp; rompt avec la monotonie.
          Mariages, événements pros, réceptions privées — et trois adresses pour vous régaler.
        </p>
        <div class="hero-ctas">
          <button class="btn btn-gold" data-scroll-id="contact">Demander un devis <span class="arr">→</span></button>
          <button class="btn btn-ghost" data-scroll-id="bienvenue">Découvrir la maison</button>
        </div>
      </div>
      <div class="scroll-ind">
        <div class="scroll-mouse"></div>
        Scrollez pour plonger
      </div>
    </section>
  `;
}

function renderBienvenue() {
  return `
    <section class="block" id="bienvenue">
      <div class="container welcome">
        <div class="reveal">
          <div class="eyebrow">Bienvenue</div>
          <div class="wbig serif">L'association de deux amoureux de la cuisine<br />&amp; du bien recevoir.</div>
          <p>
            Depuis avril 2018, Toasté imagine un service traiteur d'un nouveau genre — avec
            l'envie de <b>remettre des couleurs, de la modernité et de l'attitude</b> dans vos
            événements. Casser les codes, rompre avec la monotonie : voilà la recette.
          </p>
          <p>
            Forte de son succès, la Team Toasté grandit et ouvre son restaurant dans les Monts
            d'Or, <b>La Cantine</b>, puis essaime à Lyon et Oullins. Pour vos événements pros,
            privés, ou juste pour manger un bout chez nous : <b>toastez, vous approuverez !</b>
          </p>
        </div>
        <div class="reveal welcome-card" style="transition-delay:.12s">
          <div class="welcome-num serif">2018</div>
          <div class="tagline serif" style="margin-top:18px">
            « Remettre un peu de couleurs, de modernité et d'attitude dans les événements que vous concevez. »
          </div>
          <div class="welcome-stats">
            <div class="wstat"><div class="v serif">55+</div><div class="l">Clients pros</div></div>
            <div class="wstat"><div class="v serif">3</div><div class="l">Établissements</div></div>
            <div class="wstat"><div class="v serif">4,8★</div><div class="l">Avis Google</div></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCardsSection() {
  return `
    <section class="block" id="prestations">
      <div class="container">
        <div class="sec-head reveal">
          <div>
            <div class="eyebrow">Nos prestations</div>
            <h2 class="h-sec">Trois univers,<br /><em>une même cuisine.</em></h2>
          </div>
          <div class="right">Mariage, professionnel, particulier — chaque format a sa logique, sa plaquette et son interlocuteur.</div>
        </div>
        <div class="cards-3">
          ${PRESTATIONS.map(
            (p, i) => `
              <article class="card reveal" style="transition-delay:${i * 0.1}s">
                <div class="card-visual ${p.cls}">
                  <div class="card-num serif">0${i + 1}</div>
                  <div class="card-ph">[ photo HD — ${p.title.toLowerCase()} ]</div>
                  <div class="card-tag">${p.tag}</div>
                </div>
                <div class="card-body">
                  <h3>${p.title}</h3>
                  <p>${p.desc}</p>
                </div>
                <div class="card-foot">
                  <button class="btn btn-gold btn-sm" data-toast="Plaquette — ${p.title}" style="flex:1;justify-content:center">En savoir plus</button>
                  <button class="btn btn-ghost btn-sm" data-scroll-id="contact" style="flex:1;justify-content:center">Contact</button>
                </div>
              </article>
            `
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderEtablissements() {
  return `
    <section class="block" id="etablissements">
      <div class="container">
        <div class="sec-head reveal">
          <div>
            <div class="eyebrow">Nos établissements</div>
            <h2 class="h-sec">Trois adresses,<br /><em>trois ambiances.</em></h2>
          </div>
          <div class="right">La Cantine dans les Monts d'Or, la Maison de la Danse à Lyon, le Food Corner d'Oullins.</div>
        </div>
        <div class="cards-3">
          ${ETABS.map(
            (e, i) => `
              <article class="card reveal" style="transition-delay:${i * 0.1}s">
                <div class="card-visual ${e.cls}">
                  <div class="card-status ${e.open ? "open" : "closed"}">${e.open ? "Ouvert" : "Soirs de spectacle"}</div>
                  <div class="card-ph">[ photo HD — ${e.name} ]</div>
                </div>
                <div class="card-body">
                  <div class="city">${e.city}</div>
                  <h3>${e.name}</h3>
                  <p>${e.desc}</p>
                </div>
                <div class="card-foot">
                  <button class="btn btn-gold btn-sm" data-toast="Réservation — ${e.name}" style="flex:1;justify-content:center">Réserver</button>
                  <button class="btn btn-ghost btn-sm" data-toast="Menu — ${e.name}" style="flex:1;justify-content:center">Menu</button>
                </div>
              </article>
            `
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderValeurs() {
  const items = [
    { ic: "❦", t: "Local & de saison", d: "Des producteurs au plus près, une carte qui suit les saisons. Le bon produit avant tout." },
    { ic: "❧", t: "Fait maison", d: "Tout est cuisiné par la brigade, dans nos labos. Pas de raccourcis, que du vrai." },
    { ic: "♡", t: "Avec attention", d: "Vers le zéro déchet plastique, surplus redistribués, et beaucoup d'amour dans l'assiette." },
  ];
  return `
    <section class="block valeurs" id="valeurs">
      <div class="container">
        <div class="reveal">
          <div class="eyebrow">Les valeurs Toasté</div>
          <h2 class="h-sec" style="max-width:820px;margin:0 auto">Vers des cocktails <em>plus responsables.</em></h2>
        </div>
        <div class="valeurs-grid">
          ${items
            .map(
              (v, i) => `
                <div class="valeur reveal" style="transition-delay:${i * 0.12}s">
                  <div class="ic">${v.ic}</div>
                  <h4>${v.t}</h4>
                  <p>${v.d}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderActus() {
  return `
    <section class="block" id="actus">
      <div class="container">
        <div class="sec-head reveal">
          <div>
            <div class="eyebrow">Nos actus <span class="badge-hot">Blog</span></div>
            <h2 class="h-sec">Ce qui mijote<br /><em>en ce moment.</em></h2>
          </div>
          <div class="right">Soirées, nouveautés, coulisses — un article par mois pour suivre la vie des maisons Toasté.</div>
        </div>
        <div class="actus-grid">
          ${ACTUS.map(
            (a, i) => `
              <article class="actu reveal ${i === 0 ? "feat" : ""}" style="transition-delay:${i * 0.1}s" data-toast="Article — ${a.title}">
                <div class="actu-visual ${a.cls}"><div class="actu-ph">[ photo HD ]</div></div>
                <div class="actu-body">
                  <span class="actu-cat">${a.cat}${a.hot ? '<span class="badge-hot">Nouveau</span>' : ""}</span>
                  <h3>${a.title}</h3>
                  <p>${a.excerpt}</p>
                  <div class="actu-meta">${a.meta}</div>
                </div>
              </article>
            `
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderCta() {
  return `
    <section class="cta-devis" id="contact">
      <div class="container reveal">
        <h2 class="serif">Un projet <em>en tête ?</em><br />Parlons-en.</h2>
        <p>Dites-nous ce que vous imaginez. On revient vers vous sous 24h ouvrées avec un premier chiffrage et une proposition de rendez-vous — sans engagement.</p>
        <div class="btns">
          <button class="btn btn-gold" data-toast="Formulaire de devis — maquette">Demander un devis <span class="arr">→</span></button>
          <a class="btn btn-ghost" href="https://digifactory.fr" target="_blank" rel="noopener">Visiter la boutique ↗</a>
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  return `
    <footer>
      <div class="container">
        <div class="foot-top">
          <div class="foot-brand">
            <div class="wm serif">toasté<span class="dot">.</span></div>
            <div class="sub">&amp; APPROUVÉ</div>
            <p class="tag">Traiteur événementiel &amp; restaurants à Lyon. Toastez, vous approuverez.</p>
          </div>
          <div class="foot-col">
            <h5>Prestations</h5>
            <ul>
              ${PRESTATIONS.map((p) => `<li data-scroll-id="prestations">${p.title}</li>`).join("")}
              <li data-scroll-id="contact">Demander un devis</li>
            </ul>
          </div>
          <div class="foot-col">
            <h5>Établissements</h5>
            <ul>
              ${ETABS.map((e) => `<li data-scroll-id="etablissements">${e.name}</li>`).join("")}
              <li><a href="https://digifactory.fr" target="_blank" rel="noopener" style="color:inherit">La boutique ↗</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h5>La maison</h5>
            <ul>
              <li data-scroll-id="actus">Nos actus</li>
              <li data-scroll-id="valeurs">Nos valeurs</li>
              <li data-scroll-id="contact">Contact</li>
              <li data-toast="Mentions légales — maquette">Mentions légales</li>
            </ul>
          </div>
        </div>
        <div class="foot-bottom">
          <div>© 2026 Toasté — <b>Toastez, vous approuverez.</b></div>
          <div>hello@toastetraiteur.com · 04 78 47 12 34</div>
          <div>Maquette par <b>Bulbiz</b></div>
        </div>
      </div>
    </footer>
  `;
}

function mountPage() {
  const root = document.getElementById("root");
  root.innerHTML = `
    <div class="app">
      ${renderHeader()}
      ${renderHero()}
      ${renderBienvenue()}
      ${renderCardsSection()}
      ${renderEtablissements()}
      ${renderValeurs()}
      ${renderActus()}
      ${renderCta()}
      ${renderFooter()}
    </div>
  `;
}

function bindInteractions() {
  document.querySelectorAll("[data-scroll-id]").forEach((el) => {
    el.addEventListener("click", () => scrollToId(el.dataset.scrollId));
  });

  document.querySelectorAll("[data-scroll-top]").forEach((el) => {
    el.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (el.tagName === "A") return;
      event.stopPropagation();
      createToast(el.dataset.toast);
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  revealItems.forEach((item) => io.observe(item));

  const header = document.getElementById("site-header");
  const onScroll = () => {
    const max = document.body.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    if (window.ToasteScene) window.ToasteScene.setScroll(p);
    header.classList.toggle("scrolled", window.scrollY > 48);
  };
  const onMove = (event) => {
    if (!window.ToasteScene) return;
    window.ToasteScene.setMouse((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("mousemove", onMove);
  onScroll();
}

function initScene() {
  const canvas = document.getElementById("bg-canvas");
  if (canvas && window.ToasteScene) {
    window.ToasteScene.init(canvas);
  }
}

mountPage();
bindInteractions();
initScene();
