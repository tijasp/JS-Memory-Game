import { Card } from "./card.js";
import { Board } from "./board.js";

export class Game {
    // Config of all pair names
    #pairNames = [
        "c-plus",
        "c-sharp",
        "css",
        "html",
        "java",
        "js",
        "php",
        "python"
    ];
    
    constructor() {
        this.cards = []; // Contains all card objects
        this.flippedCards = []; // Contains currend flipped card objects
        this.moves = 0; // Total moves (+1 per card match try)
        this.freeze = false; // Freeze status of player, true = frozen.

        this.board = new Board(this.cards); // Creates board Object
    };

    /**
    * Creates Start button, and listen for a click to creates card objects and render them.
    */
    init() {
        // Creates the start button, and add it in the DOM
        const startButton = document.createElement("button");
        startButton.id = "start";
        startButton.textContent = "Start";
        document.querySelector("main").append(startButton);

        // Creates card objects
        this.createCards();
        // initialize game UI elements
        this.board.init();
        
        // When start button is clicked, create card objects, creates all game elements in the DOM and remove the start button
        startButton.addEventListener("click", () => {
            startButton.remove();
            this.board.render();
        });
    };

    /**
    * Creates 2 card object per pair name, and push them in this.cards array
    */
    createCards() {
        this.#pairNames.forEach(name => {
            for (let i = 1; i <= 2; i++) {
                this.cards.push(new Card(name, this));
            };
        });
    };

    /**
    * Verify state of the card, ignore if the player is frozen or if the card is already flipped/matched.
    * Then decide the action to perform (check match / flip card)
    * @param {object} card - Clicked card 
    */
    clickHandler(card) {
        if (card.isFlipped || this.freeze) return;
        card.flip();
    };

    /**
    * Blocks player actions for 1000ms
    */
    freezePlayer() {
        this.freeze = true;

        setTimeout(() => {
            this.freeze = false;
        }, 1000)
    };
};