export class Card {
    /**
    * Creates and manipulates the cards
    * @param {string} name - Card name
    * @param {object} game - Current game object
    */
    constructor(name, game) {
        this.game = game;

        this.name = name;
        this.isFlipped = false;
        this.isMatched = false;

        this.element = document.createElement("div");
        this.element.className = "card";

        this.img = document.createElement("img");
        this.img.className = "hidden";
        this.img.src = `../assets/${this.name}.webp`;
        this.element.append(this.img);

        this.element.addEventListener("click", () => {
            this.game.clickHandler(this);
        });
    };

    /**
    * Invert Boolean value of isFlipped property
    * Toggles the "hidden" class to display/hide the card
    */
    flip() {
        this.isFlipped = this.isFlipped === true ? false : true;
        this.img.classList.toggle("hidden");
    };

    
};