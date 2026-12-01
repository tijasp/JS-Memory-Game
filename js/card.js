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

        this.img = document.createElement("img"); // Img element in the Card div
        this.img.className = "hidden";
        this.img.src = `https://github.com/tijasp/JS-Memory-Game/blob/main/assets/${this.name}.webp?raw=true`; // GitHub Page image loading fix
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
    * Displays the card image by removing "hidden" class
    * Then informs the Game that it got flipped.
    * @param - None
    * @return - none
    */
    flip() {
        this.isFlipped = true;
        this.img.classList.remove("hidden");
        this.game.newFlippedCard(this);
    };

    /**
    * Set Boolean value of isFlipped to "false"
    * Hide the card image by adding "hidden" class
    * @param - None
    * @return - none
    */
    hide() {
        this.isFlipped = false;
        this.img.classList.add("hidden");
    };

    /**
    * Invert Boolean value of isMatched property
    * @param - None
    * @return - none
    */
    match() {
        this.isMatched = true;
        this.element.classList.add("matched");
    };
};