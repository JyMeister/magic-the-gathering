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

//not tested
// VIEW CARDS IN A DECK
decksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("view-deck-btn")) {
    const index = event.target.getAttribute("data-index");
    const deck = decks[index];}
  });
  // ADD EVENT LISTENER TO VIEW DECK BUTTONS
  const viewDeckButtons = document.querySelectorAll(".view-deck-btn");

  // REMOVE CARD FROM DECK
  viewDeckButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const index = event.target.getAttribute("data-index");
      const deck = decks[index];
    })})
  
  // ADD EVENT LISTENER TO REMOVE CARD BUTTONS
  const removeCardButtons = document.querySelectorAll(".remove-card-btn");