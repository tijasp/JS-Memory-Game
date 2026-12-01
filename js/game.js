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
        this.flippedCards = []; // Contains currend flipped card objects
        this.moves = 0; // Total moves (+1 per card match try)
        this.freeze = false; // Freeze status of player, true = frozen.

        this.board = new Board(this.cards, this); // Creates board Object
    };

    /**
    * Creates Start button, initialize Board class, and wait for a click to create a new game
    * @param - None
    * @return - none
    */
    init() {
        const startButton = document.createElement("button"); // Creates the start button element
        startButton.id = "start";
        startButton.textContent = "Start";
        document.querySelector("main").append(startButton); // Adding start button in the DOM

        this.board.init(); // initialize game UI elements
        
        // When start button is clicked, create card objects, creates all game elements in the DOM and remove the start button
        startButton.addEventListener("click", () => {
            startButton.remove();
            this.newGame();
            
        });
    };

    /**
    * Creates new game by creating card objects, shuffle the array with all cards, and render the Board.
    * @param - None
    * @return - none
    */
    newGame() {
        this.createCards(); // Creates card objects
        this.shuffle(); // Shuffles cards array
        this.board.render();
    };

    /**
    * Creates 2 card object per pair name, and push them in this.cards array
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
    * Stock a new flipped card into the flippedCards Array, 
    * then if there are 2 flipped card it start the match verification.
    * @param {object} card - Flipped card object
    * @return - none
    */
    newFlippedCard(card) {
        this.flippedCards.push(card);
        if (this.flippedCards.length == 2) this.verifyMatch();
    };

    /**
    * Checks if the flippeds card are matching, and updates the moves count.
    * If they are matching, changes isMatched property value and adding green borders to the card div.
    * If not matching, display the cards and freeze player moves for 1000ms
    * Then resets "flippedCards" Array.
    * @param - None
    * @return - none
    */
    verifyMatch() {
        this.moves ++;
        this.board.updateMovesCount();

        if (this.flippedCards[0].name === this.flippedCards[1].name) {
            this.flippedCards.forEach(card => card.match());
            this.flippedCards = [];

        } else {
            this.freeze = true;
            
            setTimeout(() => {
                this.flippedCards.forEach(card => card.hide());
                this.flippedCards = [];
                this.freeze = false;
                
            }, 1000);
        };
    };
};