export class Board {
    main = document.querySelector("main");

    /**
    * Board object, used to manipulate DOM elements of the game board.
    * @param {Array} cards - Array with all card objects
    * @return - none
    */
    constructor(cards, game) {
        this.game = game; // Current game object

        this.cards = cards; // Array with all card objects

        this.statsContainer = document.createElement("section"); // <section> where stats will be displayed
        this.movesContainer = document.createElement("h1"); // Moves count element in stats section
        this.movesCount = document.createElement("span") // Moves number
        this.bestScoreContainer = document.createElement("h1"); // Best score element in stats section
        this.bestScore = document.createElement("span"); // Best Score number

        this.cardContainer = document.createElement("section"); // <section> where cards will be displayed
    };

    /**
    * Config all board elements
    * But they are not pushed in the DOM.
    * @param - None
    * @return - none
    */
    init() {
        this.statsContainer.id = "statsSection";
        this.cardContainer.id = "cardSection";

        this.movesContainer.textContent = "Moves: ";
        this.movesCount.textContent = 0;
        this.movesCount.style.color = "var(--blue)";

        this.bestScoreContainer.textContent = "Best score: ";
        this.bestScore.textContent = this.game.bestScore;
        this.bestScore.style.color = "var(--green)";
    };

    /**
    * Append all game elements (Sections / Stats / Cards)
    * @param - None
    * @return - none
    */
    render() {
        this.main.append(this.statsContainer);
        this.main.append(this.cardContainer);

        this.movesContainer.append(this.movesCount);
        this.statsContainer.append(this.movesContainer);

        this.bestScoreContainer.append(this.bestScore);
        this.statsContainer.append(this.bestScoreContainer);
        
        this.cards.forEach(card => {
            this.cardContainer.append(card.element);
        });
    };

    /**
    * Updates the displayed moves count
    * @param - None
    * @return - none
    */
    updateMovesCount() {
        this.movesCount.textContent = this.game.moves;
    };

    /**
    * Updates the displayed Best score
    * @param {Number} newBest - New best score
    * @return - none
    */
    updateBestScore(newBest) {
        this.bestScore.textContent = newBest;
    };
};