const defaultRecipes = [
  {
    id: 1,
    title: "Mercimek Çorbası",
    category: "corba",
    time: "25 dk",
    timeMinutes: 25,
    rating: 4.8,
    difficulty: "Kolay",
    desc: "Köz tadında tereyağlı naneli sosuyla sofraların baş tacı.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 1.5, unit: "su bardağı kırmızı mercimek" },
      { amount: 1, unit: "adet orta boy soğan" },
      { amount: 1, unit: "yemek kaşığı un" },
      { amount: 1, unit: "yemek kaşığı tereyağı" },
      { amount: 1, unit: "tatlı kaşığı nane ve pul biber" }
    ],
    instructions: [
      "Tencerede yağ ile doğranmış soğanları kavurun.",
      "Unu ekleyip kokusu çıkana kadar kısık ateşte karıştırın.",
      "Yıkanmış mercimekleri ve sıcak suyu ekleyin.",
      "Mercimekler yumuşayınca blenderdan geçirin.",
      "Tereyağında kızdırılmış nane ve pul biberle sıcak servis yapın."
    ]
  },
  {
    id: 2,
    title: "Fırında Karnıyarık",
    category: "ana-yemek",
    time: "45 dk",
    timeMinutes: 45,
    rating: 4.9,
    difficulty: "Orta",
    desc: "Hafif fırınlanmış patlıcanların leziz kıymalı harçla buluşması.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 4, unit: "adet orta boy patlıcan" },
      { amount: 250, unit: "gr dana kıyma" },
      { amount: 1, unit: "adet kuru soğan" },
      { amount: 2, unit: "adet yeşil biber" },
      { amount: 1, unit: "tatlı kaşığı domates salçası" }
    ],
    instructions: [
      "Patlıcanları alacalı soyup zeytinyağı ile fırınlayarak yumuşatın.",
      "Tavada soğan, kıyma, biber ve baharatları sırayla soteleyin.",
      "Patlıcanların ortasını bir çatal yardımıyla yarıp harcı içine doldurun.",
      "Salçalı sıcak su döküp 20 dakika fırında pişirin."
    ]
  },
  {
    id: 3,
    title: "Fırın Sütlaç",
    category: "tatli",
    time: "40 dk",
    timeMinutes: 40,
    rating: 4.7,
    difficulty: "Kolay",
    desc: "Kıvamı tam yerinde, üzeri nar gibi kızarmış geleneksel tatlı.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 1, unit: "litre tam yağlı süt" },
      { amount: 1, unit: "çay bardağı pirinç" },
      { amount: 1, unit: "su bardağı toz şeker" },
      { amount: 2, unit: "yemek kaşığı buğday nişastası" },
      { amount: 1, unit: "paket vanilin" }
    ],
    instructions: [
      "Pirinçleri yumuşayana dek suda haşlayın.",
      "Süt ve şekeri ekleyip karıştırarak kaynama noktasına getirin.",
      "Az sütle açtığınız nişastayı tencereye ekleyip kıvam alana dek pişirin.",
      "Güveç kaplarına paylaştırıp fırının üst ızgarasında kızartın."
    ]
  },
  {
    id: 4,
    title: "Avokadolu Salata",
    category: "fit",
    time: "15 dk",
    timeMinutes: 15,
    rating: 4.6,
    difficulty: "Çok Kolay",
    desc: "Taptaze yeşillikler, limon ve sızma zeytinyağlı besleyici kase.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 1, unit: "adet olgun avokado" },
      { amount: 6, unit: "adet çeri domates" },
      { amount: 1, unit: "tutam taze nane ve maydanoz" },
      { amount: 2, unit: "yemek kaşığı zeytinyağı ve limon sosu" }
    ],
    instructions: [
      "Yeşillikleri bol suyla yıkayıp kurulayın.",
      "Avokadoyu ve domatesleri küp küp doğrayıp kasede bir araya getirin.",
      "Zeytinyağı ve limon sosunu döküp hafifçe karıştırarak servis edin."
    ]
  },
  {
    id: 5,
    title: "Kremalı Domates Çorbası",
    category: "corba",
    time: "20 dk",
    timeMinutes: 20,
    rating: 4.5,
    difficulty: "Kolay",
    desc: "Fırınlanmış domates lezzeti ve bol eriyen kaşar peyniri eşliğinde.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 4, unit: "adet olgun domates" },
      { amount: 1, unit: "yemek kaşığı un ve tereyağı" },
      { amount: 1, unit: "yemek kaşığı domates salçası" },
      { amount: 0.5, unit: "su bardağı süt" }
    ],
    instructions: [
      "Tereyağında unu kokusu çıkana kadar kavurun.",
      "Salça ve püre halindeki domatesleri ekleyin.",
      "Sıcak su ekleyip 15 dakika kaynatın, ardından sütü ilave edip ocaktan alın."
    ]
  },
  {
    id: 6,
    title: "Çikolatalı Sufle",
    category: "tatli",
    time: "20 dk",
    timeMinutes: 20,
    rating: 5.0,
    difficulty: "Orta",
    desc: "Dışı hafif kabuklu, içi volkan gibi akan akışkan lezzet.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    basePortion: 2,
    ingredients: [
      { amount: 80, unit: "gr bitter çikolata" },
      { amount: 50, unit: "gr tereyağı" },
      { amount: 2, unit: "adet yumurta" },
      { amount: 2, unit: "yemek kaşığı un ve toz şeker" }
    ],
    instructions: [
      "Tereyağı ve bitter çikolatayı benmari usulü eritin.",
      "Ayrı kapta yumurta ve şekeri beyazlaşana kadar çırpın.",
      "Eriyen ılık çikolatayı ve elenmiş unu karışıma ekleyin.",
      "Fırın kaplarına döküp 200 derece fırında tam 8 dakika pişirin."
    ]
  }
];

// Kategori adını ana sitedeki filtre değerleriyle eşleştir
function normalizeCategory(cat) {
  const value = String(cat || "").trim().toLocaleLowerCase("tr");
  if (value.includes("çorba") || value === "corba") return "corba";
  if (value.includes("ana") || value === "ana-yemek") return "ana-yemek";
  if (value.includes("tatlı") || value === "tatli") return "tatli";
  if (value.includes("salata") || value.includes("fit") || value.includes("kahvaltı")) return "fit";
  return "ana-yemek";
}

// Admin Panelinden gelen localStorage tariflerini ana site formatına çevir ve birleştir
function loadAllRecipes() {
  const merged = [...defaultRecipes];
  const existingTitles = new Set(
    merged.map(r => String(r.title).trim().toLocaleLowerCase("tr"))
  );

  try {
    const saved = localStorage.getItem("tazesofra_tarifler");
    if (!saved) return merged;

    const adminList = JSON.parse(saved);
    if (!Array.isArray(adminList)) return merged;

    let nextNumericId = 1000;
    adminList.forEach(item => {
      const title = String(item.title || "").trim();
      const titleKey = title.toLocaleLowerCase("tr");
      if (!title || existingTitles.has(titleKey)) return;

      existingTitles.add(titleKey);
      const timeNum = Number(item.time) || 20;
      const portionNum = Number(item.servings) || 2;

      const parsedIngredients = String(item.ingredients || "")
        .split("\n")
        .map(s => s.trim())
        .filter(Boolean)
        .map(line => {
          const match = line.match(/^(\d+(?:[.,]\d+)?)\s*(.+)$/);
          if (match) {
            return { amount: parseFloat(match[1].replace(",", ".")), unit: match[2] };
          }
          return { amount: 1, unit: line };
        });

      const parsedInstructions = String(item.instructions || "")
        .split("\n")
        .map(s => s.trim())
        .filter(Boolean);

      merged.unshift({
        id: nextNumericId++,
        title,
        category: normalizeCategory(item.category),
        time: `${timeNum} dk`,
        timeMinutes: timeNum,
        rating: 4.8,
        difficulty: item.difficulty || "Orta",
        desc: `${item.category || "Özel"} kategorisinde, yönetim panelinden eklenen lezzetli tarif.`,
        image: item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        basePortion: portionNum,
        ingredients: parsedIngredients.length ? parsedIngredients : [{ amount: 1, unit: "Malzeme belirtilmedi" }],
        instructions: parsedInstructions.length ? parsedInstructions : ["Hazırlanış bilgisi belirtilmedi."]
      });
    });
  } catch {
    return merged;
  }

  return merged;
}

const recipes = loadAllRecipes();

let favorites = [];
let userRatings = {};
let showOnlyFavorites = false;
let currentModalRecipe = null;
let currentPortion = 2;

document.addEventListener("DOMContentLoaded", function () {
  const recipeGrid = document.getElementById("recipeGrid");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearch");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sortSelect");
  const favFilterToggle = document.getElementById("favFilterToggle");

  const modal = document.getElementById("recipeModal");
  const closeModal = document.getElementById("closeModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategoryBadge = document.getElementById("modalCategoryBadge");
  const modalStats = document.getElementById("modalStats");
  const modalIngredients = document.getElementById("modalIngredients");
  const modalInstructions = document.getElementById("modalInstructions");

  const starButtons = document.querySelectorAll(".star-btn");
  const ratingFeedback = document.getElementById("ratingFeedback");
  const decreasePortionBtn = document.getElementById("decreasePortion");
  const increasePortionBtn = document.getElementById("increasePortion");
  const portionText = document.getElementById("portionText");

  function render(list) {
    if (!recipeGrid) return;
    recipeGrid.innerHTML = "";

    if (list.length === 0) {
      recipeGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
          <span style="font-size: 2.5rem;">🔍</span>
          <h3 style="margin-top: 10px; color: #444;">Aradığınız kriterde tarif bulunamadı.</h3>
          <p style="color: #777;">Filtreleri temizleyerek tekrar deneyebilirsiniz.</p>
        </div>
      `;
      return;
    }

    list.forEach((item, index) => {
      const isFav = favorites.includes(item.id);
      const displayRating = userRatings[item.id] ? `${userRatings[item.id]}.0 (Sen)` : item.rating;
      const card = document.createElement("article");
      card.className = "card";
      card.style.opacity = "0";
      card.style.transform = "translateY(14px)";
      card.style.transition = "opacity 0.35s ease, transform 0.35s ease";
      card.innerHTML = `
        <div class="card-image-box">
          <img src="${item.image}" alt="${item.title}">
          <button type="button" class="fav-btn" data-id="${item.id}">
            ${isFav ? '❤️' : '🤍'}
          </button>
          <span class="category-tag">${item.category}</span>
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span>⏱️ ${item.time} • ⚡ ${item.difficulty}</span>
            <span>⭐ ${displayRating}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <button type="button" class="btn-detail" data-detail-id="${item.id}">
            Tarifi Gör →
          </button>
        </div>
      `;
      recipeGrid.appendChild(card);

      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 30 * index);
    });

    attachCardEvents();
  }

  function attachCardEvents() {
    document.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const id = parseInt(this.getAttribute("data-id"));
        if (favorites.includes(id)) {
          favorites = favorites.filter(favId => favId !== id);
        } else {
          favorites.push(id);
        }
        favFilterToggle.textContent = `❤️ Favoriler (${favorites.length})`;
        applyFiltersAndSort();
      });
    });

    document.querySelectorAll(".btn-detail").forEach(btn => {
      btn.addEventListener("click", function () {
        const id = parseInt(this.getAttribute("data-detail-id"));
        openModal(id);
      });
    });
  }

  function applyFiltersAndSort() {
    const activeBtn = document.querySelector(".filter-btn.active");
    const activeCategory = activeBtn ? activeBtn.getAttribute("data-category") : "all";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const sortBy = sortSelect ? sortSelect.value : "default";

    let filtered = [...recipes];

    if (showOnlyFavorites) {
      filtered = filtered.filter(r => favorites.includes(r.id));
    }

    if (activeCategory !== "all") {
      filtered = filtered.filter(r => r.category === activeCategory);
    }

    if (query) {
      filtered = filtered.filter(r =>
        r.title.toLowerCase().includes(query) ||
        r.desc.toLowerCase().includes(query) ||
        r.ingredients.some(ing => ing.unit.toLowerCase().includes(query))
      );
    }

    if (sortBy === "time-asc") {
      filtered.sort((a, b) => a.timeMinutes - b.timeMinutes);
    } else if (sortBy === "time-desc") {
      filtered.sort((a, b) => b.timeMinutes - a.timeMinutes);
    } else if (sortBy === "rating-desc") {
      filtered.sort((a, b) => (userRatings[b.id] || b.rating) - (userRatings[a.id] || a.rating));
    }

    render(filtered);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      filterButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      applyFiltersAndSort();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", applyFiltersAndSort);
  }

  if (favFilterToggle) {
    favFilterToggle.addEventListener("click", function () {
      showOnlyFavorites = !showOnlyFavorites;
      this.classList.toggle("active-fav-filter", showOnlyFavorites);
      applyFiltersAndSort();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      if (clearSearchBtn) {
        clearSearchBtn.style.display = e.target.value ? "block" : "none";
      }
      applyFiltersAndSort();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      this.style.display = "none";
      applyFiltersAndSort();
    });
  }

  function renderIngredients() {
    if (!currentModalRecipe) return;
    portionText.textContent = `${currentPortion} Kişilik`;
    const ratio = currentPortion / currentModalRecipe.basePortion;

    modalIngredients.innerHTML = currentModalRecipe.ingredients
      .map(ing => {
        const scaled = Number((ing.amount * ratio).toFixed(1));
        return `<li>✔ <strong>${scaled}</strong> ${ing.unit}</li>`;
      })
      .join("");
  }

  decreasePortionBtn.addEventListener("click", function () {
    if (currentPortion > 1) {
      currentPortion--;
      renderIngredients();
    }
  });

  increasePortionBtn.addEventListener("click", function () {
    if (currentPortion < 12) {
      currentPortion++;
      renderIngredients();
    }
  });

  function updateStarUI(score) {
    starButtons.forEach(btn => {
      const val = parseInt(btn.getAttribute("data-star"));
      btn.classList.toggle("active", val <= score);
    });
  }

  starButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      if (!currentModalRecipe) return;
      const score = parseInt(this.getAttribute("data-star"));
      userRatings[currentModalRecipe.id] = score;
      updateStarUI(score);
      ratingFeedback.textContent = `${score}/5 puan verildi!`;
      applyFiltersAndSort();
    });
  });

  function openModal(id) {
    const item = recipes.find(r => r.id === id);
    if (!item || !modal) return;

    currentModalRecipe = item;
    currentPortion = item.basePortion;

    modalImg.src = item.image;
    modalCategoryBadge.textContent = item.category.toUpperCase();
    modalTitle.textContent = item.title;
    modalStats.innerHTML = `<span>⏱️ Süre: ${item.time}</span> <span>⚡ Seviye: ${item.difficulty}</span> <span>⭐ Puan: ${item.rating}</span>`;

    const savedScore = userRatings[item.id] || 0;
    updateStarUI(savedScore);
    ratingFeedback.textContent = savedScore ? `${savedScore}/5 puan verildi!` : "";

    renderIngredients();
    modalInstructions.innerHTML = item.instructions.map(step => `<li>${step}</li>`).join("");

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function hideModal() {
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  }

  if (closeModal) closeModal.addEventListener("click", hideModal);
  window.addEventListener("click", e => { if (e.target === modal) hideModal(); });
  window.addEventListener("keydown", e => { if (e.key === "Escape" && modal.style.display === "flex") hideModal(); });

  render(recipes);
});