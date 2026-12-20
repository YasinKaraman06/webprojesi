const STORAGE_KEY = "tazesofra_tarifler";
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80";

const INITIAL_RECIPES = [
  {
    id: "TS-101",
    title: "Kremalı Mantar Çorbası",
    category: "Çorba",
    time: 25,
    servings: 4,
    difficulty: "Kolay",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
    ingredients: "300g mantar\n1 yemek kaşığı tereyağı\n2 yemek kaşığı un\n200ml krema\nTuz, karabiber",
    instructions: "Mantarları soteleyin, unu ekleyip kavurun. Su ve kremayı ekleyip kaynatın."
  },
  {
    id: "TS-102",
    title: "Fırında Tavuk Şiş",
    category: "Ana Yemek",
    time: 40,
    servings: 4,
    difficulty: "Orta",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    ingredients: "500g tavuk göğsü\n2 yemek kaşığı yoğurt\nZeytinyağı\nBiber, domates",
    instructions: "Tavukları sosla marine edip şişlere dizin. 200 derece fırında pişirin."
  },
  {
    id: "TS-103",
    title: "Avokadolu Poşe Yumurta",
    category: "Kahvaltı",
    time: 15,
    servings: 2,
    difficulty: "Kolay",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
    ingredients: "2 dilim tam buğday ekmek\n1 olgun avokado\n2 yumurta\nLimon, tuz",
    instructions: "Avokadoyu ezip ekmeğe sürün, üzerine poşe yumurtaları yerleştirin."
  }
];

function getRecipes() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_RECIPES));
    return [...INITIAL_RECIPES];
  }
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveRecipes(recipes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

function generateId(recipes) {
  const nums = recipes
    .map(r => parseInt(String(r.id).replace("TS-", ""), 10))
    .filter(n => !isNaN(n));
  const next = nums.length > 0 ? Math.max(...nums) + 1 : 101;
  return `TS-${next}`;
}

// Elementler
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".panel-section");
const pageTitle = document.getElementById("pageTitle");

const statTotal = document.getElementById("statTotal");
const statCategories = document.getElementById("statCategories");
const statAvgTime = document.getElementById("statAvgTime");
const recentRecipesBody = document.getElementById("recentRecipesBody");
const recipesTableBody = document.getElementById("recipesTableBody");
const searchInput = document.getElementById("searchInput");

const recipeForm = document.getElementById("recipeForm");
const formTitle = document.getElementById("formTitle");
const recipeIdInput = document.getElementById("recipeId");
const titleInput = document.getElementById("title");
const categoryInput = document.getElementById("category");
const timeInput = document.getElementById("time");
const servingsInput = document.getElementById("servings");
const difficultyInput = document.getElementById("difficulty");
const imageInput = document.getElementById("image");
const ingredientsInput = document.getElementById("ingredients");
const instructionsInput = document.getElementById("instructions");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const sectionTitles = {
  dashboard: "Dashboard",
  list: "Tarif Listesi",
  form: "Tarif Ekle / Düzenle"
};

function switchSection(target) {
  navItems.forEach(btn => btn.classList.toggle("active", btn.dataset.section === target));
  sections.forEach(sec => sec.classList.toggle("active", sec.id === `section-${target}`));
  pageTitle.textContent = sectionTitles[target] || "Dashboard";
}

navItems.forEach(btn => {
  btn.addEventListener("click", () => switchSection(btn.dataset.section));
});

function renderDashboard(recipes) {
  statTotal.textContent = recipes.length;

  const uniqueCategories = new Set(recipes.map(r => r.category));
  statCategories.textContent = uniqueCategories.size;

  const avgTime = recipes.length
    ? Math.round(recipes.reduce((sum, r) => sum + Number(r.time), 0) / recipes.length)
    : 0;
  statAvgTime.textContent = `${avgTime} dk`;

  const recent = [...recipes].reverse().slice(0, 5);
  recentRecipesBody.innerHTML = recent.length
    ? recent.map(r => `
      <tr>
        <td><strong>${r.id}</strong></td>
        <td>${r.title}</td>
        <td>${r.category}</td>
        <td>${r.time} dk</td>
        <td>${r.servings} kişi</td>
      </tr>
    `).join("")
    : `<tr><td colspan="5">Henüz kayıtlı tarif yok.</td></tr>`;
}

function renderTable(recipes, filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("tr");
  const filtered = recipes.filter(r =>
    r.title.toLocaleLowerCase("tr").includes(query) ||
    r.category.toLocaleLowerCase("tr").includes(query) ||
    r.id.toLocaleLowerCase("tr").includes(query)
  );

  recipesTableBody.innerHTML = filtered.length
    ? filtered.map(r => `
      <tr>
        <td><strong>${r.id}</strong></td>
        <td>${r.title}</td>
        <td>${r.category}</td>
        <td>${r.time} dk</td>
        <td>${r.difficulty}</td>
        <td>${r.servings} kişi</td>
        <td>
          <div class="action-btns">
            <button class="btn-edit" onclick="editRecipe('${r.id}')">Düzenle</button>
            <button class="btn-delete" onclick="deleteRecipe('${r.id}')">Sil</button>
          </div>
        </td>
      </tr>
    `).join("")
    : `<tr><td colspan="7">Aramaya uygun kayıt bulunamadı.</td></tr>`;
}

function refreshAll() {
  const recipes = getRecipes();
  renderDashboard(recipes);
  renderTable(recipes, searchInput.value);
}

searchInput.addEventListener("input", () => {
  renderTable(getRecipes(), searchInput.value);
});

// Create & Update
recipeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";

  const title = titleInput.value.trim();
  const category = categoryInput.value.trim();
  const time = Number(timeInput.value);
  const servings = Number(servingsInput.value);
  const difficulty = difficultyInput.value;
  const image = imageInput.value.trim() || DEFAULT_IMAGE;
  const ingredients = ingredientsInput.value.trim();
  const instructions = instructionsInput.value.trim();

  if (!title || !category || !time || !servings || !ingredients || !instructions) {
    formError.textContent = "Lütfen * ile işaretli tüm zorunlu alanları doldurunuz.";
    return;
  }

  const recipes = getRecipes();
  const editingId = recipeIdInput.value;

  if (editingId) {
    const index = recipes.findIndex(r => r.id === editingId);
    if (index !== -1) {
      recipes[index] = { id: editingId, title, category, time, servings, difficulty, image, ingredients, instructions };
    }
  } else {
    recipes.push({
      id: generateId(recipes),
      title,
      category,
      time,
      servings,
      difficulty,
      image,
      ingredients,
      instructions
    });
  }

  saveRecipes(recipes);
  resetForm();
  refreshAll();
  switchSection("list");
});

window.editRecipe = function(id) {
  const recipe = getRecipes().find(r => r.id === id);
  if (!recipe) return;

  recipeIdInput.value = recipe.id;
  titleInput.value = recipe.title;
  categoryInput.value = recipe.category;
  timeInput.value = recipe.time;
  servingsInput.value = recipe.servings;
  difficultyInput.value = recipe.difficulty;
  imageInput.value = recipe.image || "";
  ingredientsInput.value = recipe.ingredients;
  instructionsInput.value = recipe.instructions;

  formTitle.textContent = `Tarifi Düzenle (${recipe.id})`;
  submitBtn.textContent = "Değişiklikleri Güncelle";
  cancelEditBtn.style.display = "inline-block";
  formError.textContent = "";

  switchSection("form");
};

window.deleteRecipe = function(id) {
  const recipes = getRecipes();
  const target = recipes.find(r => r.id === id);
  if (!target) return;

  const confirmed = confirm(`"${target.title}" (${id}) tarifini silmek istediğinize emin misiniz?`);
  if (!confirmed) return;

  const updated = recipes.filter(r => r.id !== id);
  saveRecipes(updated);
  refreshAll();
};

function resetForm() {
  recipeForm.reset();
  recipeIdInput.value = "";
  formTitle.textContent = "Yeni Tarif Ekle";
  submitBtn.textContent = "Tarifi Kaydet";
  cancelEditBtn.style.display = "none";
  formError.textContent = "";
}

cancelEditBtn.addEventListener("click", () => {
  resetForm();
  switchSection("list");
});

// İlk yükleme
refreshAll();