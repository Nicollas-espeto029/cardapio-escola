// Elementos do DOM
const menuSection = document.getElementById("menu");
const stockList = document.getElementById("product-list");
const addForm = document.getElementById("add-form");
const productForm = document.getElementById("product-form");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");

// Dados iniciais
let dishes = JSON.parse(localStorage.getItem("dishes")) || {
  "Pão com ovo": {category:"Café da manhã", ingredients:["Pão","Ovo"], img:"https://i.imgur.com/8Yp5LqL.jpg"},
  "Arroz com frango": {category:"Almoço", ingredients:["Arroz","Frango","Sal","Óleo"], img:"https://i.imgur.com/jL7uY5J.jpg"},
  "Salada de alface e tomate": {category:"Almoço", ingredients:["Alface","Tomate","Azeite"], img:"https://i.imgur.com/nxRlFYu.jpg"},
  "Sanduíche natural com suco": {category:"Lanche", ingredients:["Pão","Peito de peru","Alface","Suco"], img:"https://i.imgur.com/6o4HqJf.jpg"}
};

let products = JSON.parse(localStorage.getItem("products")) || {};

// Renderiza o cardápio
function renderMenu(){
  menuSection.innerHTML = "";
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  for(const [name, info] of Object.entries(dishes)){
    if(search && !name.toLowerCase().includes(search)) continue;
    if(category && info.category !== category) continue;

    const div = document.createElement("div");
    div.style.backgroundImage = info.img ? `url(${info.img})` : "none";
    div.innerHTML = `
      <span>${name} - ${info.category}</span>
      <span>Ingredientes: ${info.ingredients.join(", ")}</span>
      <button onclick="removeDish('${name}')">Remover</button>
    `;
    menuSection.appendChild(div);
  }
}

// Remove prato do cardápio
function removeDish(name){
  if(confirm(`Deseja realmente remover o prato "${name}" do cardápio?`)){
    delete dishes[name];
    localStorage.setItem("dishes", JSON.stringify(dishes));
    renderMenu();
  }
}

// Adiciona prato
addForm.addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("dish-name").value.trim();
  const category = document.getElementById("dish-category").value;
  const ingredients = document.getElementById("dish-ingredients").value.split(",").map(i=>i.trim());
  const img = document.getElementById("dish-img").value.trim();

  if(name && category && ingredients.length > 0){
    dishes[name] = {category, ingredients, img};
    localStorage.setItem("dishes", JSON.stringify(dishes));
    renderMenu();
    addForm.reset();
  }
});

// Renderiza estoque de produtos
function renderProducts(){
  stockList.innerHTML = "";
  for(const [name, qty] of Object.entries(products)){
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${name}: ${qty.toFixed(1)} kg</span>
      <div>
        <button onclick="consumeProduct('${name}')">Consumir</button>
        <button onclick="removeProduct('${name}')">Remover</button>
      </div>
    `;
    stockList.appendChild(li);
  }
}

// Adiciona produto ao estoque
productForm.addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("product-name").value.trim();
  const qty = parseFloat(document.getElementById("product-qty").value);

  if(name && qty > 0){
    products[name] = (products[name] || 0) + qty;
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
    productForm.reset();
  }
});

// Consome produto do estoque
function consumeProduct(name){
  if(products[name] > 0){
    products[name]--;
    if(products[name] <= 0) delete products[name];
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
  }
}

// Remove produto do estoque
function removeProduct(name){
  delete products[name];
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

// Filtros de busca e categoria
searchInput.addEventListener("input", renderMenu);
categoryFilter.addEventListener("change", renderMenu);

// Inicialização
renderMenu();
renderProducts();
