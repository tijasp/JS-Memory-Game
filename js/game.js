import { Card } from "./card.js";
import { Board } from "./board.js";

export class Game {
    // Config of all pair names
    #pairNames = [
        "python",
        "html",
        "css",
        "js",
        "php",
        "c-plus",
        "c-sharp",
        "java"
    ];
    
    constructor() {
        this.cards = []; // Contains all card objects
        this.flippedCards = []; // Contains current flipped card objects
        this.freeze = false; // Freeze status of player, true = frozen
        this.bestScore = localStorage.getItem("bestScore") || 0;
    };

    /**
    * Creates Start button, initialize Board class, and wait for a click to create a new game
    * @param - None
    * @return - none
    */
    init() {
        const startButton = document.getElementById("start"); // Creates the start button element
        const article = document.querySelector("article");
                
        // When start button is clicked, delete it and creates a new game
        startButton.addEventListener("click", () => {
            startButton.remove();
            article.remove();
            this.newGame();
        });
    };

    /**
    * Creates new game by creating card objects, shuffle cards array, and render the Board.
    * @param - None
    * @return - none
    */
    newGame() {
        this.cards = []; // Resets card array
        this.moves = 0; // Total moves (+1 per card match try)
        this.matchedPairs = 0; // Count of matched pairs

        this.createCards(); // Creates card objects
        this.shuffle(); // Shuffles cards array

        this.board = new Board(this.cards, this); // Creates/Resets new board object
        this.board.render(); // Renders board
    };

    /**
    * Creates 2 card object per pair name (configured in #pairNames array), 
    * and push them in cards array
    * @param - None
    * @return - none
    */
    createCards() {
        this.#pairNames.forEach(name => {
            for (let i = 1; i <= 2; i++) {
                this.cards.push(new Card(name, this));
            };
        });
    };

    /**
    * Shuffles the card Array using Fisher-Yates algorithm
    * @param - None
    * @return - none
    */
    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        };
    };

    /**
    * Stocks a new flipped card into the flippedCards Array, 
    * then check if there are 2 flipped card and start the match verification.
    * @param {object} card - Flipped card object
    * @return - none
    */
    newFlippedCard(card) {
        this.flippedCards.push(card);
        if (this.flippedCards.length == 2) this.verifyMatch();
    };

    /**
    * Checks if the flipped cards are matching, and updates the moves/matched pairs counters.
    * If the cards match, changes isMatched card property value and adds green borders to the card div.
    * If all pairs are matched, call the finishGame() function.
    * If cards aren't matching, displays the cards with red border colors and freezes player moves for 1000ms.
    * Then resets "flippedCards" Array.
    * @param - None
    * @return - none
    */
    verifyMatch() {
        this.moves ++;
        this.board.updateMovesCount(this.moves);

        if (this.flippedCards[0].name === this.flippedCards[1].name) {
            this.flippedCards.forEach(card => card.match());
            this.flippedCards = []; // Resets flipped card array

            this.matchedPairs ++; // Add 1 to the matched pairs counter
            if (this.matchedPairs === this.#pairNames.length) this.finishGame(); // Finish the game if all pairs are matched

        } else {
            this.freeze = true; // Freeze players
            this.flippedCards.forEach(card => card.badGuess()); // Adds card red border color
            
            setTimeout(() => { // Waits 1000s to exec these instructions
                this.flippedCards.forEach(card => {
                    card.hide(); // Hide cards
                }); 
                this.flippedCards = []; // Resets flipped card array
                this.freeze = false; // Unfreeze player
            }, 1500);
        };
    };

    /**
    * Compare actual score and best score, save it and update displayed best score if actual score is better
    * @param - None
    * @return - none
    */
    finishGame() {
        if (this.moves < this.bestScore) {
            this.bestScore = this.moves;
            this.saveScore();
            this.board.updateBestScore(this.moves);
        }; 

        this.board.displayWinMessage(this.moves, this.bestScore);
    };

    /**
    * Saves the actual score (moves count) to the localStorage
    * @param - None
    * @return - none
    */
    saveScore() {
        localStorage.setItem("bestScore", this.bestScore);
    };
};