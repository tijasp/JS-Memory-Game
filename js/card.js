export class Card {
    /**
    * Creates and manipulates the cards
    * @param {string} name - Card name
    * @param {object} game - Current game object
    */
    constructor(name, game) {
        this.game = game;

        this.name = name;
        this.isFlipped = false; // Display state of the card
        this.isMatched = false; // True if the pair is matched

        this.element = document.createElement("div"); // Card div
        this.element.className = "card";

        this.img = document.createElement("img"); // Img element in the Card div
        this.img.className = "hidden";
        this.img.src = `../assets/${this.name}.webp`;
        this.element.append(this.img); // Adding it to the card div element

        // Listen for clicks on the card element, and call Game.clickHandler() method with card object as a param
        this.element.addEventListener("click", () => {
            this.game.clickHandler(this); 
        });
    };
    

    /**
    * Invert Boolean value of isFlipped property
    * Toggles the "hidden" class to display/hide the card
    * @param - None
    * @return - none
    */
    flip() {
        this.isFlipped = this.isFlipped === true ? false : true;
        this.img.classList.toggle("hidden");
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