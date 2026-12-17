function getCart() {
  const savedText = localStorage.getItem("cart");

  if (savedText === null) {
    return {};
  }

  return JSON.parse(savedText);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount(); // keep the number in the menu up to date
}

function addToCart(productId, quantity) {
  const cart = getCart();

  // If this product isn't in the cart yet, start it at 0.
  if (cart[productId] === undefined) {
    cart[productId] = 0;
  }

  cart[productId] = cart[productId] + quantity;
  saveCart(cart);
}

function updateCartCount() {
  const cart = getCart();
  let totalPieces = 0;

  for (const productId in cart) {
    totalPieces = totalPieces + cart[productId];
  }

  document.querySelector(".cart-link").textContent = "კალათა (" + totalPieces + ")";
}

function getBranchStock(branch, productId) {
  const amount = branch.stock[productId];

  if (amount === undefined) {
    return 0;
  }

  return amount;
}


function createCard(product) {
  return `
    <a href="product-detail.html?id=${product.id}" class="product-card">
      <div>
        <img src="${product.image}" alt="${product.name}">
        <p class="product-cat">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-dose">${product.dose}</p>
      </div>
      <div class="product-bottom">
        <span class="product-price">${product.price.toFixed(2)} ₾</span>
        <span class="plus-btn" data-id="${product.id}">+</span>
      </div>
    </a>`;
}


document.addEventListener("click", function (event) {
  const clickedElement = event.target;

  if (clickedElement.classList.contains("plus-btn")) {
    event.preventDefault();

    const productId = Number(clickedElement.dataset.id);
    addToCart(productId, 1);
  }
});


updateCartCount();
