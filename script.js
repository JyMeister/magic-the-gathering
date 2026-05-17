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
      document.getElementById("results").innerHTML = `<p>Card not found. Try another name.</p>`;
      return;
    }

    const data = await response.json();
    displayCard(data);

  } catch (error) {
    document.getElementById("results").innerHTML = `<p>Something went wrong.</p>`;
  }
}



function displayCard(card) {
  const results = document.getElementById("results");

  if (card.image_uris) {
    results.innerHTML = `<img src="${card.image_uris.normal}" alt="${card.name}" />`;
  } else {
    results.innerHTML = `<img src="${card.card_faces[0].image_uris.normal}" alt="${card.name}" />`;
  }
}



const featuredCards = ["Black Lotus", "Lightning Bolt", "Counterspell"];

async function loadFeaturedCards() {
  for (let i = 0; i < featuredCards.length; i++) {
    const response = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(featuredCards[i])}`);
    const data = await response.json();

    const img = document.getElementById(`featured-card-${i + 1}`);
    img.src = data.image_uris.normal;
    img.alt = data.name;
  }
}
loadFeaturedCards();