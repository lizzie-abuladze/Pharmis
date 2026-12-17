const params = new URLSearchParams(location.search);
let productId = Number(params.get("id")); 

if (isNaN(productId) || productId === 0) {
  productId = 1;
}

let product = null;
for (const item of products) {
  if (item.id === productId) {
    product = item;
  }
}

if (product === null) {
  product = products[0];
}


function setText(selector, text) {
  document.querySelector(selector).textContent = text;
}



document.title = product.name + " — PHARMIS";
setText("#name", product.name);
setText("#category", product.category);
setText("#dose", product.dose);
setText("#description", product.description);
setText(".detail-price", product.price.toFixed(2) + " ₾");

const mainImage = document.querySelector(".detail-main-img");
mainImage.src = product.image;
mainImage.alt = product.name;


let branchListHtml = "";
let branchCount = 0;

for (const branch of branches) {
  const piecesInBranch = getBranchStock(branch, product.id);

  if (piecesInBranch > 0) {
    branchCount = branchCount + 1;
    branchListHtml +=
      `<li>${branch.city}, ${branch.name} (${branch.address}) - ${piecesInBranch} ცალი</li>`;
  }
}

setText("#branch-count", "ხელმისაწვდომია " + branchCount + " ფილიალში");
document.querySelector("#branch-list").innerHTML = branchListHtml;



let quantity = 1; 

document.querySelector("#minus").addEventListener("click", function () {
  if (quantity > 1) {
    quantity = quantity - 1;
  }
  setText("#quantity", quantity);
});

document.querySelector("#plus").addEventListener("click", function () {
  quantity = quantity + 1;
  setText("#quantity", quantity);
});

document.querySelector("#add").addEventListener("click", function () {
  addToCart(product.id, quantity);
  setText("#add", "დაემატა ✓"); 
});



let otherCardsHtml = "";
let shown = 0;

for (const item of products) {
  if (item.id !== product.id && shown < 4) {
    otherCardsHtml = otherCardsHtml + createCard(item);
    shown = shown + 1;
  }
}

document.querySelector(".products-grid").innerHTML = otherCardsHtml;
