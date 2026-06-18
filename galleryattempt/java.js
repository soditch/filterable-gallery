<script>
  /* ---------------------------------------------------------------
     DATA — swap these for your real categories, products, and images.
     Each item's `categories` array can hold one or many of the
     CATEGORIES ids below. `image` can be a real URL; leave it null
     to fall back to a placeholder swatch + icon.
  ----------------------------------------------------------------*/

  const ICONS = {
    lighting:  '<path d="M9 4h6l2 5H7l2-5z"/><line x1="12" y1="9" x2="12" y2="19"/><line x1="8" y1="20" x2="16" y2="20"/>',
    textiles:  '<path d="M16 3l5 4-3 3-2-1v9a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-9l-2 1-3-3 5-4 2 2h4z"/>',
    furniture: '<path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M3 11h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/><line x1="5" y1="18" x2="5" y2="21"/><line x1="19" y1="18" x2="19" y2="21"/>',
    ceramics:  '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18"/><path d="M9 4l3 5 3-5"/>',
    outdoor:   '<path d="M12 3l4 6h-2l4 6h-3l3 5H6l3-5H6l4-6H8z"/><line x1="12" y1="20" x2="12" y2="23"/>',
    botanical: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="6" rx="2" ry="3"/><ellipse cx="12" cy="18" rx="2" ry="3"/><ellipse cx="6" cy="12" rx="3" ry="2"/><ellipse cx="18" cy="12" rx="3" ry="2"/>',
    clear:     '<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>',
  };

  function icon(name, size) {
    size = size || 16;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  const CATEGORIES = [
    { id: 'lighting',  label: 'Lighting' },
    { id: 'textiles',  label: 'Textiles' },
    { id: 'furniture', label: 'Furniture' },
    { id: 'ceramics',  label: 'Ceramics' },
    { id: 'outdoor',   label: 'Outdoor' },
    { id: 'botanical', label: 'Botanical' },
  ];

  const ITEMS = [
    { title: 'Brass Arc Floor Lamp',       categories: ['lighting'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Hand-loomed Wool Throw',      categories: ['textiles'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Reclaimed Oak Armchair',      categories: ['furniture'],                    url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Stoneware Vase Set',          categories: ['ceramics', 'botanical'],        url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Cedar Garden Bench',          categories: ['outdoor', 'furniture'],         url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Linen Table Runner',          categories: ['textiles'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Pendant Cluster Light',       categories: ['lighting'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Terracotta Planter Trio',     categories: ['ceramics', 'outdoor', 'botanical'], url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Woven Rattan Chair',          categories: ['furniture', 'outdoor'],         url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Brushed Brass Sconce',        categories: ['lighting'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Block-print Cushion Cover',   categories: ['textiles'],                     url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
    { title: 'Dried Botanical Wreath',      categories: ['botanical'],                    url: 'https://fractalcannabis.com/rainbow-guava', image: https://fractalcannabis.com/wp-content/uploads/2024/06/caddyl-Edit-copy.png },
  ];

  const SWATCHES = [
    ['#EFE7DA', '#D8CFC0'],
    ['#E3E8DE', '#C7D0C1'],
    ['#EAD9CE', '#D2B79C'],
    ['#E0E4E8', '#C3CBD1'],
  ];

  /* ------------------------- STATE & LOGIC ------------------------- */

  const selected = new Set();

  function toggleCategory(id) {
    if (selected.has(id)) selected.delete(id); else selected.add(id);
    render();
  }

  function clearAll() {
    selected.clear();
    render();
  }

  function getFiltered() {
    // OR logic: an item shows if it matches ANY selected tag.
    // For AND logic (must match every selected tag), change `.some` to `.every`.
    if (selected.size === 0) return ITEMS;
    return ITEMS.filter((item) => item.categories.some((c) => selected.has(c)));
  }

  /* ----------------------------- RENDER ----------------------------- */

  const filterbarEl = document.getElementById('fg-filterbar');
  const gridEl = document.getElementById('fg-grid');
  const countEl = document.getElementById('fg-count');
  const emptyEl = document.getElementById('fg-empty');

  function renderFilterbar() {
    filterbarEl.innerHTML = '';

    CATEGORIES.forEach((cat) => {
      const isActive = selected.has(cat.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fg-chip' + (isActive ? ' is-active' : '');
      btn.setAttribute('aria-pressed', String(isActive));
      btn.setAttribute('aria-label', 'Filter by ' + cat.label);
      btn.innerHTML =
        '<span class="fg-chip-hole" aria-hidden="true"></span>' +
        icon(cat.id, 16) +
        '<span>' + cat.label + '</span>';
      btn.addEventListener('click', () => toggleCategory(cat.id));
      filterbarEl.appendChild(btn);
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'fg-clear';
    clearBtn.disabled = selected.size === 0;
    clearBtn.innerHTML = icon('clear', 14) + 'Clear';
    clearBtn.addEventListener('click', clearAll);
    filterbarEl.appendChild(clearBtn);
  }

  function renderGrid() {
    const filtered = getFiltered();
    countEl.textContent = filtered.length + ' of ' + ITEMS.length + ' pieces';

    gridEl.innerHTML = '';

    if (filtered.length === 0) {
      gridEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }
    gridEl.hidden = false;
    emptyEl.hidden = true;

    filtered.forEach((item, i) => {
      const [a, b] = SWATCHES[i % SWATCHES.length];
      const primaryCatId = item.categories[0];

      const card = document.createElement('a');
      card.className = 'fg-card';
      card.href = item.url;

      const art = document.createElement('div');
      art.className = 'fg-card-art';

      if (item.image) {
        art.innerHTML = '<img src="' + item.image + '" alt="' + item.title + '">';
      } else {
        art.style.backgroundImage = 'linear-gradient(135deg, ' + a + ', ' + b + ')';
        art.innerHTML = icon(primaryCatId, 28);
      }

      const body = document.createElement('div');
      body.className = 'fg-card-body';
      body.innerHTML = '<p class="fg-card-title">' + item.title + '</p>';

      card.appendChild(art);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  function render() {
    renderFilterbar();
    renderGrid();
  }

  render();
</script>
