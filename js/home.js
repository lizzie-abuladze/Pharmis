const homeGrid = document.querySelector(".products-grid");

const firstFourProducts = products.slice(0, 4);

let cardsHtml = "";
for (const product of firstFourProducts) {
  cardsHtml = cardsHtml + createCard(product);
}

homeGrid.innerHTML = cardsHtml;
