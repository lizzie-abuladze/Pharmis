const medicineInput = document.querySelector("#medicine");
const citySelect = document.querySelector("#city");
const branchesGrid = document.querySelector(".branches-grid");
const mapFrame = document.querySelector("#map");

const cityColors = {
  "თბილისი": "#2f8f5b",
  "ბათუმი": "#1f7fb8",
  "ქუთაისი": "#d9822b",
  "რუსთავი": "#8a55b5",
};


function getPlace(branch) {
  const cleanAddress = branch.address.replace("#", ""); 
  return encodeURIComponent(cleanAddress + ", " + branch.city + ", საქართველო");
}

function showMap(place) {
  mapFrame.src = "https://www.google.com/maps?q=" + place + "&output=embed";
}


function findMatchingProducts(branch, searchText) {
  const matches = [];

  for (const product of products) {
    const piecesInBranch = getBranchStock(branch, product.id);
    const hasStock = piecesInBranch > 0;
    const nameMatches = product.name.toLowerCase().includes(searchText);

    if (hasStock && nameMatches) {
      matches.push(product);
    }
  }

  return matches;
}

function createBranchCard(branch, matchingProducts) {
  let tagsHtml = "";
  for (const product of matchingProducts) {
    const pieces = getBranchStock(branch, product.id);
    tagsHtml += `<span class="med-tag">${product.name} (${pieces} ც.)</span>`;
  }

  const place = getPlace(branch);
  const color = cityColors[branch.city];

  return `
    <div class="branch-card" style="--color: ${color}">
      <div class="branch-card-top"><h3>${branch.city} - ${branch.name}</h3></div>
      <p class="branch-meta">📍 ${branch.address}</p>
      <button class="map-btn" data-place="${place}">რუკაზე ნახვა</button>
      <a class="map-link" target="_blank" href="https://www.google.com/maps/search/?api=1&query=${place}">Google Maps ↗</a>
      <div class="branch-meds-list">${tagsHtml}</div>
    </div>`;
}

function showBranches() {
  const searchText = medicineInput.value.trim().toLowerCase();
  const selectedCity = citySelect.value; 
  let cardsHtml = "";

  for (const branch of branches) {
    if (selectedCity !== "all" && branch.city !== selectedCity) {
      continue; 
    }

    const matchingProducts = findMatchingProducts(branch, searchText);
    if (matchingProducts.length === 0) {
      continue;
    }

    cardsHtml += createBranchCard(branch, matchingProducts);
  }

  if (cardsHtml === "") {
    cardsHtml = "<p>ასეთი წამალი მარაგში ვერ მოიძებნა</p>"; 
  }

  branchesGrid.innerHTML = cardsHtml;
}


medicineInput.addEventListener("input", showBranches);
citySelect.addEventListener("change", showBranches);

branchesGrid.addEventListener("click", function (event) {
  const clickedElement = event.target;

  if (clickedElement.classList.contains("map-btn")) {
    showMap(clickedElement.dataset.place);
    mapFrame.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

showBranches();
showMap(getPlace(branches[0]));
