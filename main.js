(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const grid = document.getElementById("home-grid");
  const empty = document.getElementById("empty");
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const count = document.getElementById("home-count");
  const heroCount = document.getElementById("hero-count");
  const dialog = document.getElementById("home-dialog");

  let homes = [];
  let activeFilter = "all";
  let query = "";
  let observer = null;

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  const tagList = (tags, className = "tag-list") => {
    const list = document.createElement("ul");
    list.className = className;
    tags.forEach((tag) => {
      const item = document.createElement("li");
      item.className = "tag";
      item.textContent = tag;
      list.appendChild(item);
    });
    return list;
  };

  const makeCard = (home) => {
    const card = document.createElement("article");
    card.className = "home-card reveal";

    const preview = document.createElement("button");
    preview.className = "home-preview";
    preview.type = "button";
    preview.dataset.openHome = home.slug;
    preview.setAttribute("aria-label", `View ${home.title}`);
    const image = document.createElement("img");
    image.src = home.preview;
    image.alt = `${home.title} coded home screen`;
    image.loading = "lazy";
    preview.appendChild(image);

    const body = document.createElement("div");
    body.className = "home-body";

    const topline = document.createElement("div");
    topline.className = "home-topline";
    const title = document.createElement("h3");
    title.className = "home-title";
    title.textContent = home.title;
    const author = document.createElement("span");
    author.className = "home-author";
    author.textContent = `by ${home.author}`;
    topline.append(title, author);

    const description = document.createElement("p");
    description.className = "home-description";
    description.textContent = home.description;

    const footer = document.createElement("div");
    footer.className = "home-footer";
    const download = document.createElement("a");
    download.className = "download-link";
    download.href = home.download;
    download.download = `${home.slug}-index.html`;
    download.textContent = "Download ↓";

    footer.append(tagList(home.tags), download);
    body.append(topline, description, footer);
    card.append(preview, body);
    return card;
  };

  const observeReveals = () => {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
      );
    }
    nodes.forEach((node) => observer.observe(node));
  };

  const matches = (home) => {
    const hasTag = activeFilter === "all" || home.tags.includes(activeFilter);
    if (!hasTag) return false;
    if (!query) return true;
    const haystack = [home.title, home.author, home.description, ...home.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  };

  const renderGrid = () => {
    const visible = homes.filter(matches);
    grid.replaceChildren(...visible.map(makeCard));
    empty.hidden = visible.length !== 0;
    count.textContent = `${visible.length} ${visible.length === 1 ? "home" : "homes"}`;
    observeReveals();
  };

  const buildFilters = () => {
    const tags = [...new Set(homes.flatMap((home) => home.tags))].sort((a, b) =>
      a.localeCompare(b)
    );
    const all = ["all", ...tags];
    filters.replaceChildren(
      ...all.map((tag) => {
        const button = document.createElement("button");
        button.className = `chip${tag === activeFilter ? " active" : ""}`;
        button.type = "button";
        button.dataset.filter = tag;
        button.textContent = tag === "all" ? "All" : tag;
        return button;
      })
    );
  };

  const renderFeatured = () => {
    const home = homes.find((item) => item.featured) || homes[0];
    if (!home) return;
    setText("featured-title", home.title);
    setText("featured-description", home.description);
    setText("featured-author", home.author);
    const image = document.getElementById("featured-image");
    image.src = home.preview;
    image.alt = `${home.title} coded home screen`;
    const tags = document.getElementById("featured-tags");
    tags.replaceChildren(...tagList(home.tags).children);
    const download = document.getElementById("featured-download");
    download.href = home.download;
    download.download = `${home.slug}-index.html`;
    download.innerHTML = `Download index.html <span class="arrow" aria-hidden="true">↓</span>`;
    const detailButton = document.querySelector("[data-open-home]");
    if (detailButton) detailButton.dataset.openHome = home.slug;
  };

  const openHome = (slug) => {
    const home = homes.find((item) => item.slug === slug);
    if (!home || !dialog) return;
    const image = document.getElementById("dialog-image");
    image.src = home.preview;
    image.alt = `${home.title} coded home screen`;
    setText("dialog-title", home.title);
    setText("dialog-description", home.description);
    setText("dialog-author", home.author);
    setText("dialog-tags", home.tags.join(" / "));
    const download = document.getElementById("dialog-download");
    download.href = home.download;
    download.download = `${home.slug}-index.html`;
    const source = document.getElementById("dialog-source");
    source.href = home.download;
    dialog.showModal();
    history.replaceState(null, "", `#${home.slug}`);
  };

  const closeHome = () => {
    if (!dialog || !dialog.open) return;
    dialog.close();
  };

  if (dialog) {
    document.getElementById("dialog-close").addEventListener("click", closeHome);
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (outside) closeHome();
    });
    dialog.addEventListener("close", () => {
      history.replaceState(null, "", location.pathname + location.search);
    });
    dialog.addEventListener("cancel", () => {
      history.replaceState(null, "", location.pathname + location.search);
    });
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-home]");
    if (trigger) {
      event.preventDefault();
      openHome(trigger.dataset.openHome);
    }
  });

  filters.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    filters.querySelectorAll(".chip").forEach((node) => {
      node.classList.toggle("active", node === chip);
    });
    renderGrid();
  });

  search.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    renderGrid();
  });

  fetch("homes.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      homes = Array.isArray(data.homes) ? data.homes : [];
      if (!homes.length) throw new Error("No homes found");
      heroCount.textContent = String(homes.length);
      renderFeatured();
      buildFilters();
      renderGrid();
      if (location.hash.length > 1) {
        const slug = decodeURIComponent(location.hash.slice(1));
        if (homes.some((home) => home.slug === slug)) openHome(slug);
      }
    })
    .catch(() => {
      grid.replaceChildren();
      empty.hidden = false;
      empty.textContent = "The shelf could not load. Check the connection and try again.";
      count.textContent = "Unavailable";
      heroCount.textContent = "0";
    });
})();
