/* ============================================================================
 * MIIOT.COM.AR — Lógica de pestañas, filtros y galería de proyectos
 * ============================================================================ */

(function () {
  const data = window.SITE_DATA;
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  /* ---------- Navegación por pestañas + hash URL ---------- */
  function activateTab(tabId, updateHash = true) {
    const valid = ["inicio", "proyectos", "robotica", "sobre-mi"];
    const target = valid.includes(tabId) ? tabId : "inicio";

    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === target;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${target}`);
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-goto-tab]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(el.dataset.gotoTab);
    });
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) activateTab(hash, false);
  });

  /* ---------- Render de Proyectos ---------- */
  const projectsGrid = document.getElementById("projects-grid");
  let activeProjectFilter = "all";

  function renderProjects() {
    const items = data.projects.filter((p) => {
      if (activeProjectFilter === "all") return true;
      return p.categories.includes(activeProjectFilter);
    });

    projectsGrid.innerHTML = items
      .map((p) => {
        const mediaCount = [];
        if (p.images.length) mediaCount.push(`${p.images.length} foto${p.images.length > 1 ? "s" : ""}`);
        if (p.videos.length) mediaCount.push(`${p.videos.length} video${p.videos.length > 1 ? "s" : ""}`);

        const posStyle = p.coverPos ? ` style="object-position: ${p.coverPos};"` : "";
        const thumbHtml = p.cover
          ? `<img src="${p.cover}" alt="${p.title}" loading="lazy"${posStyle} />`
          : `<div class="project-placeholder">
               <div class="placeholder-code">${p.placeholderIcon || "PROYECTO"}</div>
               <div class="placeholder-sub">${p.placeholderSub || ""}</div>
             </div>`;

        return `
          <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Ver detalles de ${p.title}">
            <div class="project-thumb">
              ${thumbHtml}
              <span class="project-badge">${p.badge}</span>
              ${mediaCount.length ? `<span class="media-count-badge">${mediaCount.join(" · ")}</span>` : ""}
            </div>
            <div class="project-body">
              <h3 class="project-title">${p.title}</h3>
              <div class="project-client">${p.client}</div>
              <p class="project-desc">${p.shortDesc}</p>
              <div class="chips">
                ${p.tags.slice(0, 6).map((t) => `<span class="chip">${t}</span>`).join("")}
              </div>
              <div class="project-footer">
                <span>Ver ficha técnica${mediaCount.length ? " y galería" : ""}</span>
                <span>→</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll("[data-proj-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjectFilter = btn.dataset.projFilter;
      document.querySelectorAll("[data-proj-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects();
    });
  });

  /* ---------- Modal de Detalle de Proyecto ---------- */
  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  function openProjectModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p) return;

    modalTitle.textContent = p.title;

    let galleryHtml = "";
    if (p.images.length > 0) {
      galleryHtml = `
        <div class="gallery-stage">
          <img id="modal-main-img" class="gallery-main-img" src="${p.images[0].src}" alt="${p.title}" />
          <div id="modal-img-caption" class="gallery-caption">${p.images[0].caption || ""}</div>
        </div>
        ${
          p.images.length > 1
            ? `<div class="gallery-thumbs">
                ${p.images
                  .map(
                    (img, idx) => `
                    <button class="thumb-btn ${idx === 0 ? "active" : ""}" data-img-idx="${idx}" aria-label="Ver foto ${idx + 1}">
                      <img src="${img.src}" alt="Miniatura ${idx + 1}" loading="lazy" />
                    </button>`
                  )
                  .join("")}
               </div>`
            : ""
        }
      `;
    }

    let videosHtml = "";
    if (p.videos.length > 0) {
      videosHtml = `
        <div class="modal-section-title">Videos de demostración</div>
        <div class="video-grid">
          ${p.videos
            .map(
              (v) => `
              <div class="video-card">
                <video controls preload="metadata" playsinline>
                  <source src="${v.src}" type="video/mp4" />
                  Tu navegador no soporta reproducción de video HTML5.
                </video>
                <div class="video-label">${v.title}</div>
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    const specsHtml = p.specs
      ? `<div class="specs-table">
          ${p.specs
            .map(
              (s) => `
              <div class="spec-box">
                <div class="spec-label">${s.label}</div>
                <div class="spec-val">${s.value}</div>
              </div>`
            )
            .join("")}
         </div>`
      : "";

    modalBody.innerHTML = `
      <div style="font-size:0.86rem; color:var(--muted); margin-bottom:14px;">${p.client} · <span style="color:var(--accent); font-weight:600;">${p.badge}</span></div>
      ${galleryHtml}
      ${videosHtml}
      <div class="modal-section-title">Especificaciones técnicas</div>
      ${specsHtml}
      <div class="modal-section-title">Arquitectura y puntos clave</div>
      <ul class="exp-list" style="margin-bottom:16px;">
        ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="modal-section-title">Stack utilizado</div>
      <div class="chips">
        ${p.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
      </div>
    `;

    // Bind thumbnail gallery switcher
    const mainImg = document.getElementById("modal-main-img");
    const captionEl = document.getElementById("modal-img-caption");
    modalBody.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.imgIdx);
        const img = p.images[idx];
        if (!img) return;
        mainImg.src = img.src;
        captionEl.textContent = img.caption || "";
        modalBody.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modalBackdrop.querySelectorAll("video").forEach((v) => v.pause());
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeProjectModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeProjectModal();
    }
  });

  /* ---------- Render de Recursos de Robótica ---------- */
  const resourcesGrid = document.getElementById("resources-grid");
  let activeResFilter = "all";

  function renderResources() {
    const items = data.roboticsResources.filter((r) => {
      if (activeResFilter === "all") return true;
      return r.category === activeResFilter;
    });

    resourcesGrid.innerHTML = items
      .map((r) => {
        const isReady = r.status === "ready" && r.url;
        const thumbHtml = r.image
          ? `<div class="res-thumb"><img src="${r.image}" alt="${r.title}" loading="lazy" /></div>`
          : "";
        const creditHtml = r.credit ? `<div class="res-credit">${r.credit}</div>` : "";
        const guideBtnHtml = r.guideHtml
          ? `<button class="btn btn-ghost btn-sm" data-res-guide="${r.id}">Ver guía de armado</button>`
          : "";

        const isExternalPage = r.isLink === true;
        const actionHtml = isReady
          ? `<div class="res-actions">
               <a class="btn btn-primary btn-sm" href="${r.url}" ${isExternalPage ? "" : "download"}>${r.downloadLabel || "Descargar recurso"}${isExternalPage ? " →" : " ↓"}</a>
               ${guideBtnHtml}
             </div>`
          : `<div class="res-actions"><span class="res-status-soon">Próximamente</span></div>`;

        return `
          <article class="resource-card ${isReady ? "is-ready" : ""}">
            ${thumbHtml}
            <div class="res-body">
              <div class="res-meta">
                <span class="res-cat">${r.categoryLabel}</span>
                <span class="res-fmt">${r.format}</span>
              </div>
              <h3 class="res-title">${r.title}</h3>
              <p class="res-desc">${r.description}</p>
              ${creditHtml}
              ${actionHtml}
            </div>
          </article>
        `;
      })
      .join("");

    resourcesGrid.querySelectorAll("[data-res-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = data.roboticsResources.find((item) => item.id === btn.dataset.resGuide);
        if (!res) return;
        modalTitle.textContent = res.title;
        modalBody.innerHTML = `
          ${res.image ? `<div class="gallery-stage" style="margin-bottom:16px;"><img class="gallery-main-img" src="${res.image}" alt="${res.title}" /></div>` : ""}
          ${res.guideHtml}
          <div style="margin-top:18px;">
            <a class="btn btn-primary" href="${res.url}" download>${res.downloadLabel || "Descargar paquete (.zip)"} ↓</a>
          </div>
        `;
        modalBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
  }

  document.querySelectorAll("[data-res-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeResFilter = btn.dataset.resFilter;
      document.querySelectorAll("[data-res-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderResources();
    });
  });

  /* ---------- Inicialización ---------- */
  renderProjects();
  renderResources();

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) {
    activateTab(initialHash, false);
  }
})();
