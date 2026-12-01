// GET DECKS FROM LOCALSTORAGE
const decks = JSON.parse(localStorage.getItem("decks")) || [];
const cards = JSON.parse(localStorage.getItem("cards")) || [];

// GET THE CONTAINER WHERE DECKS WILL DISPLAY
const decksContainer = document.getElementById("decks-container");

// IF NO DECKS EXIST SHOW A MESSAGE
if (decks.length === 0) {
  decksContainer.innerHTML = `<p>No decks created yet. Go search for some cards :3</p>`;
} else {
  // LOOP THROUGH EACH DECK AND DISPLAY IT
  decks.forEach((deck, index) => {
    const deckCard = document.createElement("div");
    deckCard.classList.add("deck-card");

    deckCard.innerHTML = `
      <h2>${deck.name}</h2>
      ${deck.subname ? `<p class="deck-subname">${deck.subname}</p>` : ""}
      <p class="deck-colors">Colors: ${deck.colors.join(", ")}</p>
      <p class="deck-count">Cards: ${deck.cards.length}</p>
      <button class="delete-deck-btn" data-index="${index}">Delete Deck</button>
      <button class="view-deck-btn" data-index="${index}">View Deck</button>
    `;

    decksContainer.appendChild(deckCard);
  });
}

// DELETE A DECK
decksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-deck-btn")) {
    const index = event.target.getAttribute("data-index");

    // REMOVE DECK FROM ARRAY
    decks.splice(index, 1);

    // SAVE UPDATED ARRAY BACK TO LOCALSTORAGE
    localStorage.setItem("decks", JSON.stringify(decks));

    // RELOAD THE PAGE TO REFLECT CHANGES
    location.reload();
  }
});


// VIEW CARDS IN A DECK
decksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("view-deck-btn")) {
    const index = event.target.getAttribute("data-index");
    const deck = decks[index];
   
    const deckView = document.getElementById("deck-view");
    const deckTitle = document.getElementById("deck-view-title");

    deckTitle.textContent = `${deck.name} (${deck.cards.length} cards)`;
    deckView.innerHTML = "";

    deck.cards.forEach((card) => {
      const img = document.createElement("img");
      img.src = card.image;
      img.alt = card.name;
      deckView.appendChild(img);
    })


    }
  else {
    deckView.innerHTML = "<p>Select a deck to view its cards.</p>";
  }
  });

