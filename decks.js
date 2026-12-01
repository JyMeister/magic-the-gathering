// GET DECKS FROM LOCALSTORAGE
const decks = JSON.parse(localStorage.getItem("decks")) || [];

const manaSymbols = {
  white: "W",
  blue: "U",
  black: "B",
  red: "R",
  green: "G",
}
    // TURN A LIST OF COLORS INTO A STRING OF MANA SYMBOLS
    function colorSymbols(colors) {
      return colors.map((color) => {
        const letter = manaSymbols[color];
        return `<img class="mana-symbol" src="https://svgs.scryfall.io/card-symbols/${letter}.svg" alt="${color}">`;
      }).join("");
    }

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
      <p class="deck-colors">${colorSymbols(deck.colors)}</p>
      <p class="deck-count" id="deck-count-${index}">Cards: ${deck.cards.length}</p>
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

// DRAW THE CARDS FOR ONE DECK
function showDeck(index) {
  const deck = decks[index];
  const deckView = document.getElementById("deck-results");
  const deckTitle = document.getElementById("deck-view-title");

  deckTitle.textContent = `${deck.name} (${deck.cards.length} cards)`;
  deckView.innerHTML = "";

  deck.cards.forEach((card, cardIndex) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("deck-view-card");

    const img = document.createElement("img");
    img.src = card.image;
    img.alt = card.name;

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-card-btn");
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("data-deck", index);
    removeBtn.setAttribute("data-card", cardIndex);

    wrapper.appendChild(img);
    wrapper.appendChild(removeBtn);
    deckView.appendChild(wrapper);
  });
}

// VIEW CARDS IN A DECK

// VIEW CARDS IN A DECK
decksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("view-deck-btn")) {
    const index = event.target.getAttribute("data-index");
    showDeck(index);
  }
});

// REMOVE A CARD FROM A DECK
document.getElementById("deck-results").addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-card-btn")) {
    const deckIndex = event.target.getAttribute("data-deck");
    const cardIndex = event.target.getAttribute("data-card");

    // remove the card and save
    decks[deckIndex].cards.splice(cardIndex, 1);
    localStorage.setItem("decks", JSON.stringify(decks));

    // update the "Cards: X" count in the deck box
    document.getElementById(`deck-count-${deckIndex}`).textContent =
      `Cards: ${decks[deckIndex].cards.length}`;

    // redraw the cards so the numbers on the buttons stay correct
    showDeck(deckIndex);
  }
});

