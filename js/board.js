export class Board {
    main = document.querySelector("main");

    /**
    * Board object, used to manipulate DOM elements of the game board.
    * @param {Array} cards - Array with all card objects
    */
    constructor(cards) {
        this.cards = cards; // Array with all card objects
        this.statsContainer = document.createElement("section"); // <section> where stats will be displayed
        this.cardContainer = document.createElement("section"); // <section> where cards will be displayed
    };

    /**
    * Creates card section, stats sections
    * But they are not pushed in the DOM.
    */
    init() {
        this.statsContainer.id = "statsSection";
        this.cardContainer.id = "cardSection";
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
};