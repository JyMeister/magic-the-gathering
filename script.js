const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", () => {
  searchCard();
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchCard();
  }
});



async function searchCard() {
  const input = searchInput.value;

  try {
    const response = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(input)}`);

    if (!response.ok) {
      document.getElementById("results").innerHTML = `<p>This Card Doesn't Exist :3</p>`;
      return;
    }

    const data = await response.json();
    displayCard(data);

  } catch (error) {
    document.getElementById("results").innerHTML = `<p>Try Again :3</p>`;
  }
}



function displayCard(card) {
  const results = document.getElementById("results");

  const image = card.image_uris
    ? card.image_uris.normal
    : card.card_faces[0].image_uris.normal;

  results.innerHTML = `
    <div class="result-card">
      <img src="${image}" alt="${card.name}" />
      <div class="add-to-deck-overlay">
        <button class="add-to-deck-button">Add to Deck</button>
      </div>
    </div>
  `;
}



const featuredCards = ["It'll Quench Yah!", "Murder", "Serra Angel"];

async function loadFeaturedCards() {
  for (let i = 0; i < featuredCards.length; i++) {
    const response = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(featuredCards[i])}`);
    const data = await response.json();

    const img = document.getElementById(`featured-card-${i + 1}`);
    img.src = data.image_uris.normal;
    img.alt = data.name;

    const card = img.closest(".card");
    card.querySelector("h3").textContent = data.name;
    card.querySelector("p").textContent = data.type_line;
  }
}
loadFeaturedCards();