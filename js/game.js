import { Card } from "./card.js";
import { Board } from "./board.js";

export class Game {
    // Config of all pair names
    #pairs = [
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

        this.board = new Board(this.cards)
    };

    /**
    * Creates Start button, and listen for a click to creates card objects and render them.
    */
    init() {
        const startButton = document.createElement("button");
        startButton.id = "start";
        startButton.textContent = "Start";
        document.querySelector("main").append(startButton);
        
        startButton.addEventListener("click", () => {
            this.createCards();
        });
    };

    /**
    * Creates 2 card object per pair name, and push them in this.cards array
    */
    createCards() {
        this.#pairs.forEach(name => {
            for (let i = 1; i <= 2; i++) {
                this.cards.push(new Card(name));
            };
        });
    };

};