const productsGrid = document.querySelector(".products-grid");
const searchInput = document.querySelector("#search");
const categoryPills = document.querySelectorAll(".filter-pill");

let selectedCategory = "ყველა";


function showProducts() {
  const searchText = searchInput.value.trim().toLowerCase();
  let cardsHtml = "";

  for (const product of products) {
    const nameMatches = product.name.toLowerCase().includes(searchText);
    const categoryMatches =
      selectedCategory === "ყველა" || product.category === selectedCategory;

    if (nameMatches && categoryMatches) {
      cardsHtml = cardsHtml + createCard(product);
    }
  }

  if (cardsHtml === "") {
    cardsHtml = "<p>პროდუქტი ვერ მოიძებნა</p>"; 
  }

  productsGrid.innerHTML = cardsHtml;
}


function selectPill(clickedPill, pillNumber) {
  for (const pill of categoryPills) {
    pill.classList.remove("active");
  }
  clickedPill.classList.add("active");

  if (pillNumber === 0) {
    selectedCategory = "ყველა";
  } else {
    selectedCategory = clickedPill.textContent;
  }

  showProducts();
}


searchInput.addEventListener("input", showProducts);

for (let i = 0; i < categoryPills.length; i++) {
  const pill = categoryPills[i];

  pill.addEventListener("click", function (event) {
    event.preventDefault(); 
    selectPill(pill, i);
  });
}

showProducts();
