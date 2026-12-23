// EDIT THIS FILE to update products, business contacts, WhatsApp and social links.
const SITE_CONFIG = {
  // Add your official WhatsApp number with country code, digits only, e.g. "919876543210".
  whatsappNumber: "",
  // Add your official enquiry email. The form opens the visitor's email app.
  enquiryEmail: "",
  products: [
    {name:"Embroidery Accessories",desc:"Decorative embroidery and applique-style options.",image:"assets/embroidery.jpg"},
    {name:"Brand Labels",desc:"Branding details and label options for apparel.",image:"assets/brand-labels.jpg"},
    {name:"Decorative Accessories",desc:"Decorative elements for fashion and garment ranges.",image:"assets/decorative.jpg"},
    {name:"Fashion Trims",desc:"Finishing details and trims for apparel.",image:"assets/fashion-trims.jpg"},
    {name:"Ribbons & Tapes",desc:"Colourful ribbon and tape options for garment use.",image:"assets/ribbons.jpg"}
  ],
  instagramUrl: "",
  youtubeUrl: "",
  facebookUrl: ""
};

const grid = document.querySelector("#product-grid");
grid.innerHTML = SITE_CONFIG.products.map(p => `
  <article class="product-card">
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div><h3>${p.name}</h3><p>${p.desc}</p><a href="#contact" data-product="${p.name}">Enquire about this →</a></div>
  </article>`).join("");

document.querySelectorAll("[data-product]").forEach(link => link.addEventListener("click", () => {
  const message = document.querySelector('textarea[name="message"]');
  if (message) message.value = `I would like to enquire about: ${link.dataset.product}`;
}));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded","false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
const wa = document.querySelector("#whatsapp-link");
if (SITE_CONFIG.whatsappNumber) {
  wa.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  wa.target = "_blank"; wa.rel = "noopener";
} else {
  wa.href = "#contact";
  wa.title = "Add your WhatsApp number in script.js";
}

document.querySelector("#enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Wholesale enquiry - Vardhman Impex");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\nRequirement:\n${data.get("message")}`
  );
  if (SITE_CONFIG.enquiryEmail) {
    window.location.href = `mailto:${SITE_CONFIG.enquiryEmail}?subject=${subject}&body=${body}`;
    document.querySelector("#form-status").textContent = "Your email app should open with the enquiry prepared.";
  } else {
    document.querySelector("#form-status").textContent = "Demo mode: add your official enquiryEmail in script.js to activate email enquiries.";
  }
});
