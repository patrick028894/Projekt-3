const ADMIN_CODE = "1111";

let products = JSON.parse(localStorage.getItem("products")) || [
{
id:1,
name:"Premium Hoodie",
price:"59.99€",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80",
desc:"Moderner Hoodie mit hochwertigem Look.",
category:"fashion"
},
{
id:2,
name:"Wireless Speaker",
price:"89.99€",
image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80",
desc:"Bluetooth Lautsprecher mit starkem Sound.",
category:"tech"
},
{
id:3,
name:"Desk Setup",
price:"129.99€",
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
desc:"Modernes Setup für Arbeit, Gaming und Schule.",
category:"home"
}
];

let settings = JSON.parse(localStorage.getItem("settings")) || {
shopTitle:"Elite Shop",
heroTitle:"Willkommen im Elite Shop",
heroText:"Moderne Produkte, übersichtlich dargestellt und einfach zu verwalten.",
bgColor:"#f4f4f4",
sidebarColor:"#111827",
buttonColor:"#2563eb",
textColor:"#111827"
};

function save(){
localStorage.setItem("products", JSON.stringify(products));
}

function saveSettingsStorage(){
localStorage.setItem("settings", JSON.stringify(settings));
}

function applySettings(){
document.getElementById("shopTitle").innerText = settings.shopTitle;
document.getElementById("heroTitle").innerText = settings.heroTitle;
document.getElementById("heroText").innerText = settings.heroText;

document.documentElement.style.setProperty("--bg", settings.bgColor);
document.documentElement.style.setProperty("--sidebar", settings.sidebarColor);
document.documentElement.style.setProperty("--button", settings.buttonColor);
document.documentElement.style.setProperty("--text", settings.textColor);
}

function fillAdminFields(){
document.getElementById("editShopTitle").value = settings.shopTitle;
document.getElementById("editHeroTitle").value = settings.heroTitle;
document.getElementById("editHeroText").value = settings.heroText;

document.getElementById("bgColor").value = settings.bgColor;
document.getElementById("sidebarColor").value = settings.sidebarColor;
document.getElementById("buttonColor").value = settings.buttonColor;
document.getElementById("textColor").value = settings.textColor;
}

function renderProducts(list){
const container = document.getElementById("productContainer");
container.innerHTML = "";

list.forEach(p=>{
container.innerHTML += `
<div class="product">
<img src="${p.image}">
<div class="product-content">
<h3>${p.name}</h3>
<p>${p.desc}</p>
<b>${p.price}</b>
</div>
</div>
`;
});
}

function showPage(page){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));

if(page==="home"){
document.getElementById("homePage").classList.add("active");
renderProducts(products);
}

if(page==="adminLogin"){
document.getElementById("adminLoginPage").classList.add("active");
}

if(page==="admin"){
document.getElementById("adminPage").classList.add("active");
renderAdminProducts();
fillAdminFields();
}
}

function showCategory(category){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById("homePage").classList.add("active");
renderProducts(products.filter(p=>p.category===category));
}

function login(){
const code = document.getElementById("adminCode").value;

if(code === ADMIN_CODE){
document.getElementById("loginText").innerText = "";
showPage("admin");
}else{
document.getElementById("loginText").innerText = "Zugriff nicht möglich";
}
}

function saveTexts(){
settings.shopTitle = document.getElementById("editShopTitle").value;
settings.heroTitle = document.getElementById("editHeroTitle").value;
settings.heroText = document.getElementById("editHeroText").value;

saveSettingsStorage();
applySettings();
alert("Texte gespeichert");
}

function saveDesign(){
settings.bgColor = document.getElementById("bgColor").value;
settings.sidebarColor = document.getElementById("sidebarColor").value;
settings.buttonColor = document.getElementById("buttonColor").value;
settings.textColor = document.getElementById("textColor").value;

saveSettingsStorage();
applySettings();
alert("Design gespeichert");
}

function resetDesign(){
settings.bgColor = "#f4f4f4";
settings.sidebarColor = "#111827";
settings.buttonColor = "#2563eb";
settings.textColor = "#111827";

saveSettingsStorage();
applySettings();
fillAdminFields();
alert("Design zurückgesetzt");
}

function addProduct(){
const product = {
id:Date.now(),
name:document.getElementById("name").value,
price:document.getElementById("price").value,
image:document.getElementById("image").value,
desc:document.getElementById("desc").value,
category:document.getElementById("category").value
};

products.push(product);
save();
renderProducts(products);
renderAdminProducts();

document.getElementById("name").value = "";
document.getElementById("price").value = "";
document.getElementById("image").value = "";
document.getElementById("desc").value = "";

alert("Produkt gespeichert");
}

function renderAdminProducts(){
const div = document.getElementById("adminProducts");
div.innerHTML = "";

products.forEach(p=>{
div.innerHTML += `
<div class="admin-row">
<div>
<b>${p.name}</b><br>
<small>${p.price} · ${p.category}</small>
</div>
<button class="delete-btn" onclick="deleteProduct(${p.id})">Löschen</button>
</div>
`;
});
}

function deleteProduct(id){
products = products.filter(p=>p.id !== id);
save();
renderProducts(products);
renderAdminProducts();
}

applySettings();
renderProducts(products);
