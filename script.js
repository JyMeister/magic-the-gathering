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
      // Show the container so the user can see the error message
      document.getElementById("results").innerHTML = `<p>This Card Doesn't Exist :3</p>`;
      document.querySelector(".results").classList.add("show-results"); 
      return;
    }
    const data = await response.json();
    
    // REVEAL THE RESULTS CONTAINER RIGHT HERE
    document.querySelector(".results").classList.add("show-results");
    
    displayCard(data);
  } catch (error) {
    document.getElementById("results").innerHTML = `<p>Try Again :3</p>`;
    document.querySelector(".results").classList.add("show-results");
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
      <button class="choose-deck-button" id="choose-deck-btn">Choose Deck</button>
      <button id="back-btn">Back</button>
    </div>
  </div>
`;

  const resultCard = document.querySelector(".result-card");
  const addBtn = document.getElementById("add-to-deck-btn");
  const createBtn = document.getElementById("create-deck-btn");
  const chooseDeckBtn = document.getElementById("choose-deck-btn");

  // TRACKS WHERE WE ARE IN THE CYCLE
  let cycleComplete = false;

  addBtn.addEventListener("click", () => {
    addBtn.style.opacity = "0";
    addBtn.style.transition = "opacity 0.3s ease";
    setTimeout(() => {
      addBtn.style.display = "none";
      createBtn.style.display = "block";
      chooseDeckBtn.style.display = "block";
      cycleComplete = true; // CYCLE IS NOW DONE
    }, 300);
  });

  // RESET WHEN MOUSE LEAVES
  resultCard.addEventListener("mouseleave", () => {
    // DONT RESET IF FORM IS OPEN
    if (resultCard.classList.contains("form-open")) {
      return;
    } else if (addBtn.onClick) {
      cycleComplete = true; // IF WE LEFT BEFORE THE CYCLE COMPLETED, FORCE IT TO COMPLETE
    }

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



// CHOOSE EXISTING DECK TO ADD CARD TO
async function chooseDeck() {
  // FETCH DECKS FROM LOCAL STORAGE OR API
  const decks = JSON.parse(localStorage.getItem("decks")) || [];
  // DISPLAY DECK SELECTION UI (THIS IS JUST A PLACEHOLDER)
  const deckNames = decks.map(deck => deck.name).join("\n");
  const selectDeck = prompt(`Select a deck to add ${card.name}:\n${deckNames}`);
}





// OPEN DECK FORM WHEN CREATE DECK IS CLICKED
createBtn.addEventListener("click", () => {
  const resultsDiv = document.getElementById("results");
  const deckForm = document.getElementById("deck-form-container");
  const backBtn = document.getElementById("back-btn");

  // OPEN THE FORM
  resultsDiv.classList.add("slide-left");
  deckForm.classList.add("active");
  resultCard.classList.add("form-open");

  // HIDE CREATE DECK AND ADD TO DECK, SHOW BACK BUTTON
  createBtn.style.display = "none";
  addBtn.style.display = "none";
  backBtn.style.display = "block";
});

// OPEN CHOOSE DECK PANEL
chooseDeckBtn.addEventListener("click", () => {
  const resultsDiv = document.getElementById("results");
  const chooseDeckContainer = document.getElementById("choose-deck-container");
  const backBtn = document.getElementById("back-btn");
  const deckList = document.getElementById("deck-list");

  // GET DECKS FROM LOCALSTORAGE
  const decks = JSON.parse(localStorage.getItem("decks")) || [];

  // BUILD THE DECK LIST
  if (decks.length === 0) {
    deckList.innerHTML = `<p class="no-decks-message">No decks created yet.</p>`;
  } else {
    deckList.innerHTML = "";
    decks.forEach((deck, index) => {
      const item = document.createElement("div");
      item.classList.add("deck-list-item");
      item.textContent = deck.name;
      item.setAttribute("data-index", index);

      // WHEN USER CLICKS A DECK
      item.addEventListener("click", () => {
        // ADD CARD TO THE SELECTED DECK
        decks[index].cards.push({
          name: card.name,
          image: image,
          type: card.type_line,
          mana_cost: card.mana_cost
        });

        // SAVE UPDATED DECKS BACK TO LOCALSTORAGE
        localStorage.setItem("decks", JSON.stringify(decks));

        // CLOSE THE PANEL
        resultsDiv.classList.remove("slide-left");
        chooseDeckContainer.classList.remove("active");
        resultCard.classList.remove("form-open");

        // RESET BUTTONS
        chooseDeckBtn.style.display = "none";
        createBtn.style.display = "none";
        addBtn.style.display = "block";
        addBtn.style.opacity = "1";
        backBtn.style.display = "none";
        cycleComplete = false;

        // SHOW CONFIRMATION MESSAGE
        showConfirmation(`${card.name} added to ${decks[index].name}!`);
      });

      deckList.appendChild(item);
    });
  }

  // SLIDE CARD LEFT AND OPEN PANEL
  resultsDiv.classList.add("slide-left");
  chooseDeckContainer.classList.add("active");
  resultCard.classList.add("form-open");

  // HIDE BUTTONS SHOW BACK
  createBtn.style.display = "none";
  chooseDeckBtn.style.display = "none";
  addBtn.style.display = "none";
  backBtn.style.display = "block";
});

// BACK BUTTON CLOSES THE FORM
const backBtn = document.getElementById("back-btn");

backBtn.addEventListener("click", () => {
  const resultsDiv = document.getElementById("results");
  const deckForm = document.getElementById("deck-form-container");
  const chooseDeckContainer = document.getElementById("choose-deck-container");

  // CLOSE BOTH PANELS
  resultsDiv.classList.remove("slide-left");
  deckForm.classList.remove("active");
  chooseDeckContainer.classList.remove("active");
  resultCard.classList.remove("form-open");

  // RESET BUTTONS
  createBtn.style.display = "none";
  chooseDeckBtn.style.display = "none";
  addBtn.style.display = "block";
  addBtn.style.opacity = "1";
  backBtn.style.display = "none";
  cycleComplete = false;
  
  // RESET CYCLE
  cycleComplete = false;
});

// HANDLE FORM SUBMISSION
const deckFormEl = document.getElementById("deck-form");
deckFormEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const deckName = document.getElementById("deck-name").value;
  const deckSubname = document.getElementById("deck-subname").value;

  const selectedColors = [];
  document.querySelectorAll(".color-options input:checked").forEach((checkbox) => {
    selectedColors.push(checkbox.value);
  });

  // VALIDATE AT LEAST ONE COLOR IS SELECTED
  if (selectedColors.length === 0) {
    alert("Please select at least one color.");
    return;
  }

 // SAVE THE DECK
const newDeck = {
  name: deckName,
  subname: deckSubname,
  colors: selectedColors,
  cards: []
};

// GET EXISTING DECKS FROM LOCALSTORAGE OR START WITH EMPTY ARRAY
const existingDecks = JSON.parse(localStorage.getItem("decks")) || [];

// ADD NEW DECK TO THE ARRAY
existingDecks.push(newDeck);

// SAVE BACK TO LOCALSTORAGE
localStorage.setItem("decks", JSON.stringify(existingDecks));

console.log("Deck Saved:", newDeck);
console.log("All Decks:", existingDecks);


// SUBMITTING THE FORM
  deckFormEl.addEventListener("submit", (event) => {
    event.preventDefault();

    // RESET THE FORM AND SLIDE BACK
    deckFormEl.reset();
    document.getElementById("results").classList.remove("slide-left");
    document.getElementById("deck-form-container").classList.remove("active");
    resultCard.classList.remove("form-open");
    
    // RESET THE BUTTONS BACK TO THE ORIGINAL "Add to Deck" STATE
    addBtn.style.display = "block";  // SHOW THE ORIGINAL BUTTON
    addBtn.style.opacity = "1";  // RESET OPACITY IN CASE IT WAS CHANGED
    createBtn.style.display = "none"; // HIDE 'CREATE DECK' BUTTON
    backBtn.style.display = "none";  // HIDE 'BACK' BUTTON
    
    
    cycleComplete = false; // RESET THE CYCLE FLAG
  })})};


// SHOW CONFIRMATION MESSAGE
function showConfirmation(message) {
  const confirmation = document.getElementById("confirmation-message");
  confirmation.textContent = message;
  confirmation.classList.add("show");

  // FADE OUT AFTER 2 SECONDS
  setTimeout(() => {
    confirmation.classList.remove("show");
  }, 2000);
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

    document.getElementById(`featured-name-${i + 1}`).textContent = data.name;
    document.getElementById(`featured-type-${i + 1}`).textContent = data.type_line;
  }
}
loadFeaturedCards();