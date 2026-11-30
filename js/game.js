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
        this.cards = [];
        this.flippedCards = [];
        this.moves = 0;
        this.freeze = false;

        this.board = new Board(this.cards, this);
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
                this.cards.push(new Card(name));
            };
        });
    };

    /**
    * Verify state of the card, ignore if the player is frozen or if the card is already flipped/matched.
    * @param {object} card - Clicked card 
    */
    clickHandler(card) {
        if (card.isFlipped || this.freeze) return;
        
    };

    /**
    * Freeze a player for 1 second
    */
    freezePlayer() {
        this.freeze = true;

        setTimeout(() => {
            this.freeze = false;
        }, 1000)};
};