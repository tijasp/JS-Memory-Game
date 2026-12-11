export class Card {
    /**
    * Creates and manipulates the cards
    * @param {string} name - Card name
    * @param {object} game - Current game object
    */
    constructor(name, game) {
        this.game = game;  // Current game object

        this.name = name; // Card name
        this.isFlipped = false; // Display state of the card
        this.isMatched = false; // True if the pair is matched

        this.element = document.createElement("div"); // Card div
        this.element.className = "card";

        this.hiddenImg = document.createElement("img"); // Hidden image element in the Card div
        this.hiddenImg.className = "front";
        this.hiddenImg.src = `assets/hidden.webp`;
        this.hiddenImg.alt = "Illustration of an hidden card"
        this.hiddenImg.draggable = false;
        this.element.append(this.hiddenImg); // Adding it to the card div element

        this.img = document.createElement("img"); // Logo image element in the Card div
        this.img.className = "back";
        this.img.src = `assets/${this.name}.webp`;
        this.img.alt = `${this.name} logo`;
        this.img.draggable = false;
        this.element.append(this.img); // Adding it to the card div element

        // Listen for clicks on the card element, and call clickHandler() method
        this.element.addEventListener("click", () => this.clickHandler());
    };
    
    /**
    * Verify the actual state of the card when clicked, then flip the card or ignore it.
    * @param - None
    * @return - none
    */
    clickHandler() {
        if (this.isFlipped || this.isMatched || this.game.freeze) return;
        this.flip();
    };

    /**
    * Sets Boolean value of isFlipped to "true"
    * Displays the card image by removing "flipped" class
    * Then informs the Game that it got flipped.
    * @param - None
    * @return - none
    */
    flip() {
        this.isFlipped = true;
        this.element.classList.add("flipped");
        this.game.newFlippedCard(this);
    };

    /**
    * Sets Boolean value of isFlipped to "false"
    * Hide the card image by adding "flipped" class
    * @param - None
    * @return - none
    */
    hide() {
        this.isFlipped = false;
        this.element.classList.remove("flipped");
        this.element.style.borderColor = "var(--blue)";
    };

    /**
    * Inverts Boolean value of isMatched property
    * @param - None
    * @return - none
    */
    match() {
        this.isMatched = true;
        this.element.style.borderColor = "var(--green)";
    };

    /**
    * Adds red borders
    * @param - None
    * @return - none
    */
    badGuess() {
        this.element.style.borderColor = "var(--red)";
    };
};