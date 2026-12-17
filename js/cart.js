const cartBox = document.querySelector("#cart");
const savedBox = document.querySelector("#saved");


function getSaved() {
  const savedText = localStorage.getItem("saved");

  if (savedText === null) {
    return [];
  }

  return JSON.parse(savedText);
}

function saveSaved(savedList) {
  localStorage.setItem("saved", JSON.stringify(savedList));
}

function getTotalStock(productId) {
  let total = 0;

  for (const branch of branches) {
    total = total + getBranchStock(branch, productId);
  }

  return total;
}

function findProduct(productId) {
  for (const product of products) {
    if (product.id === productId) {
      return product;
    }
  }
}

function createCartRow(product, quantity) {
  const stock = getTotalStock(product.id);

  let stockBadge = "";
  if (stock > 15) {
    stockBadge = '<span class="badge">✓ მარაგშია</span>';
  } else {
    stockBadge = `<span class="badge low">● დარჩა ${stock}</span>`;
  }

  let pricePerPiece = "";
  if (quantity > 1) {
    pricePerPiece = `<small>${product.price.toFixed(2)} ₾ ცალი</small>`;
  }

  const rowPrice = (product.price * quantity).toFixed(2);

  return `
    <div class="cart-item" data-id="${product.id}">
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-info">
        <h3>${product.name}</h3>
        <p>${product.dose}</p>
        ${stockBadge}
        <div class="cart-controls">
          <div class="stepper">
            <button data-action="minus">−</button>
            <span>${quantity}</span>
            <button data-action="plus">+</button>
          </div>
          <button data-action="remove">წაშლა</button>
          <button data-action="save">შენახვა მოგვიანებით</button>
        </div>
      </div>
      <div class="cart-price">${rowPrice} ₾ ${pricePerPiece}</div>
    </div>`;
}

function showCartItems() {
  const cart = getCart();
  let rowsHtml = "";
  let totalPrice = 0;
  let productCount = 0;

  for (const product of products) {
    const quantity = cart[product.id];

    if (quantity === undefined) {
      continue;
    }

    rowsHtml += createCartRow(product, quantity);
    totalPrice = totalPrice + product.price * quantity;
    productCount = productCount + 1;
  }

  document.querySelector("#cart-count").textContent = productCount + " პროდუქტი";

  if (rowsHtml === "") {
    cartBox.innerHTML = "<p>კალათა ცარიელია</p>"; // "the cart is empty"
  } else {
    cartBox.innerHTML =
      rowsHtml + `<h3 class="cart-total">ჯამი: ${totalPrice.toFixed(2)} ₾</h3>`;
  }
}

function showSavedItems() {
  const savedList = getSaved();
  let savedHtml = "";

  for (const productId of savedList) {
    const product = findProduct(productId);

    savedHtml += `
      <p class="saved-row" data-id="${productId}">შენახული: ${product.name}
        <button data-action="restore">კალათაში დაბრუნება</button></p>`;
  }

  savedBox.innerHTML = savedHtml;
}

function showSuggestions() {
  const cart = getCart();
  let cardsHtml = "";
  let shown = 0;

  for (const product of products) {
    const isInCart = cart[product.id] !== undefined;

    if (!isInCart && shown < 4) {
      cardsHtml += createCard(product);
      shown = shown + 1;
    }
  }

  document.querySelector(".products-grid").innerHTML = cardsHtml;
}

function showCart() {
  showCartItems();
  showSavedItems();
  showSuggestions();
}


function increaseQuantity(cart, productId) {
  if (cart[productId] < getTotalStock(productId)) {
    cart[productId] = cart[productId] + 1;
  }
}

function decreaseQuantity(cart, productId) {
  if (cart[productId] > 1) {
    cart[productId] = cart[productId] - 1;
  }
}

function removeFromCart(cart, productId) {
  delete cart[productId];
}

function saveForLater(cart, savedList, productId) {
  delete cart[productId]; 

  if (!savedList.includes(productId)) {
    savedList.push(productId);
  }
}

function restoreToCart(cart, savedList, productId) {
  if (cart[productId] === undefined) {
    cart[productId] = 1;
  }

  const newSavedList = [];
  for (const id of savedList) {
    if (id !== productId) {
      newSavedList.push(id);
    }
  }
  return newSavedList;
}



document.addEventListener("click", function (event) {
  const clickedElement = event.target;

  if (clickedElement.classList.contains("plus-btn")) {
    showCart();
    return;
  }

  const action = clickedElement.dataset.action;
  if (action === undefined) {
    return;
  }

  const parentWithId = clickedElement.closest("[data-id]");
  const productId = Number(parentWithId.dataset.id);

  let cart = getCart();
  let savedList = getSaved();

  if (action === "plus") {
    increaseQuantity(cart, productId);
  } else if (action === "minus") {
    decreaseQuantity(cart, productId);
  } else if (action === "remove") {
    removeFromCart(cart, productId);
  } else if (action === "save") {
    saveForLater(cart, savedList, productId);
  } else if (action === "restore") {
    savedList = restoreToCart(cart, savedList, productId);
  }

  saveSaved(savedList);
  saveCart(cart);
  showCart();
});


showCart();
