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


// FETCH CARD DATA FROM Scryfall API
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
        <button class="add-to-deck-button" id="add-to-deck-btn">Add to Deck</button>
        <button class="create-deck-button" id="create-deck-btn">Create a Deck</button>
      </div>
    </div>
  `;

  const resultCard = document.querySelector(".result-card");
  const addBtn = document.getElementById("add-to-deck-btn");
  const createBtn = document.getElementById("create-deck-btn");

  // TRACKS WHERE WE ARE IN THE CYCLE
  let cycleComplete = false;

  addBtn.addEventListener("click", () => {
    addBtn.style.opacity = "0";
    addBtn.style.transition = "opacity 0.3s ease";
    setTimeout(() => {
      addBtn.style.display = "none";
      createBtn.style.display = "block";
      cycleComplete = true; // CYCLE IS NOW DONE
    }, 300);
  });

  // RESET WHEN MOUSE LEAVES
  resultCard.addEventListener("mouseleave", () => {
    if (cycleComplete) {
      // ONLY RESETS AFTER THE FULL CYCLE HAS COMPLETED
      setTimeout(() => {
        addBtn.style.display = "block";
        addBtn.style.opacity = "1";
      }, 300);
      addBtn.style.transition = "opacity 0.3s ease";
      createBtn.style.display = "none";
      cycleComplete = false; // RESETS THE CYCLE FLAG
    } else {
      // CYCLE NOT COMPLETE YET JUST RESET NORMALLY
      addBtn.style.display = "block";
      addBtn.style.opacity = "1";
      createBtn.style.display = "none";
    }
  });
}


// FEATURED CARDS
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