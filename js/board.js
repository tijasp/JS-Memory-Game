export class Board {
    main = document.querySelector("main");

    /**
    * Board object, used to manipulate DOM elements of the game.
    * @param {Array} cards - Array with all card objects
    * @param {Object} game - Current game object
    */
    constructor(cards, game) {
        this.cards = cards;
        this.statsContainer = document.createElement("section");
        this.cardContainer = document.createElement("section");

        this.game = game;
    };

    /**
    * Creates card section, stats sections, and card elements (with a click event listeners)
    * But they are not pushed in the DOM.
    */
    init() {
        this.statsContainer.id = "statsSection";
        this.cardContainer.id = "cardSection";

        this.cards.forEach(card => {
            card.element.className = "card";
            card.img = document.createElement("img");
            card.img.className = "hidden";
            card.img.src = `../assets/${card.name}.webp`;
            card.element.append(card.img);

            card.element.addEventListener("click", () => {
                this.game.clickHandler(card);
            });
        });
    };

    /**
    * Append all game elements (Sections / Stats / Cards)
    */
    render() {
        this.main.append(this.statsContainer);
        this.main.append(this.cardContainer);

        this.cards.forEach(card => {
            this.cardContainer.append(card.element);
        });
    };

    /**
    * Switch the isFlipped boolean property, and add/remove hidden class of img
    * @param {object} card - Card to flip
    */
    flip(card) {
        card.flip();
        card.img.classList.toggle("hidden");
    };
};