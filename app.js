"use strict";

const productList = document.getElementById("productList");

function addBuyButtonEvents() {
  const buyButtons = document.querySelectorAll(".buy-button");

  buyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert(`Vara lagd i varukorg: ${button.dataset.name}`);
    });
  });
}

function renderProducts(products) {
  productList.textContent = "";

  products.forEach((product) => {
    const article = document.createElement("article");
    article.classList.add("product-card");

    if (product.badge) {
      const badge = document.createElement("span");
      badge.classList.add("badge");
      badge.textContent = product.badge;
      article.appendChild(badge);
    }

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.imageAlt;

    const heading = document.createElement("h3");
    heading.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = `${product.price} kr`;

    const buyButton = document.createElement("button");
    buyButton.type = "button";
    buyButton.classList.add("buy-button");
    buyButton.dataset.name = product.name;
    buyButton.textContent = "Köp";

    article.appendChild(image);
    article.appendChild(heading);
    article.appendChild(description);
    article.appendChild(price);
    article.appendChild(buyButton);
    productList.appendChild(article);
  });

  addBuyButtonEvents();
}

async function loadProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error(`HTTP-fel: ${response.status}`);
    }

    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error("Kunde inte hämta produkterna:", error);
    productList.textContent = "Kunde inte hämta produkterna. Försök igen senare.";
    productList.classList.add("error-message");
  }
}

loadProducts();
