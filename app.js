// Artwork Portfolio Catalog
const artworks = [
  {
    id: 1,
    title: "Apex Horizon Emblem",
    category: "smart-logos",
    categoryLabel: "Smart Logo / Automotive",
    price: "$1,850 USD / 1,850 USDT",
    desc: "A futuristic aerodynamic emblem crafted for ultra-luxury EV and hypercar manufacturers. Includes full vector masters and trademark exclusivity rights.",
    image: "https://picsum.photos/seed/apexlogo/700/600"
  },
  {
    id: 2,
    title: "The Silicon Thinker",
    category: "caricatures",
    categoryLabel: "Conceptual Caricature",
    price: "$750 USD / 750 USDT",
    desc: "A striking satire of artificial cognition versus human emotion. Available as an exclusive digital original and ultra-high-resolution print file.",
    image: "https://picsum.photos/seed/siliconart/700/600"
  },
  {
    id: 3,
    title: "Celestial Sovereign",
    category: "concept-art",
    categoryLabel: "Digital Fine Art",
    price: "$2,400 USD / 2,400 USDT",
    desc: "Deep atmospheric digital painting blending obsidian shadows with layered gold leaf textures. Monumental scale for high-end luxury interior displays.",
    image: "https://picsum.photos/seed/celestialart/700/600"
  },
  {
    id: 4,
    title: "Monarch Aerodynamic Insignia",
    category: "smart-logos",
    categoryLabel: "Prestige Brand Mark",
    price: "$1,450 USD / 1,450 USDT",
    desc: "Minimalist sovereign wings designed for aerospace and luxury mobility marques seeking unmistakable international presence.",
    image: "https://picsum.photos/seed/monarchlogo/700/600"
  }
];

const gridContainer = document.getElementById('artworkGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const modal = document.getElementById('artModal');
const modalClose = document.getElementById('modalClose');

// Render artworks dynamically
function displayArtworks(items) {
  gridContainer.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'art-card';
    card.onclick = () => openArtworkModal(item);
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="art-thumb" loading="lazy">
      <div class="art-info">
        <div>
          <span class="art-cat">${item.categoryLabel}</span>
          <h3 class="art-title">${item.title}</h3>
        </div>
        <div class="art-footer">
          <span class="art-price">${item.price.split('/')[0]}</span>
          <span class="art-view-btn">Inspect Piece →</span>
        </div>
      </div>
    `;
    gridContainer.appendChild(card);
  });
}

// Category filter logic
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.getAttribute('data-category');
    if (cat === 'all') {
      displayArtworks(artworks);
    } else {
      const filtered = artworks.filter(a => a.category === cat);
      displayArtworks(filtered);
    }
  });
});

// Modal inspection handler
function openArtworkModal(item) {
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalCat').textContent = item.categoryLabel;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalPrice').textContent = item.price;
  document.getElementById('modalImg').src = item.image;
  
  const inquiryLink = `mailto:contact@royagallery.art?subject=Acquisition Inquiry: ${encodeURIComponent(item.title)}&body=I am interested in acquiring "${encodeURIComponent(item.title)}" (${item.price}). Please provide wire/crypto payment details.`;
  document.getElementById('modalBuyLink').href = inquiryLink;

  modal.style.display = 'flex';
}

function closeArtworkModal() {
  modal.style.display = 'none';
}

modalClose.addEventListener('click', closeArtworkModal);
window.addEventListener('click', (e) => {
  if (e.target === modal) closeArtworkModal();
});

// Initial run
displayArtworks(artworks);
