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
    * @param - None
    * @return - none
    */
    init() {
        const startButton = document.createElement("button"); // Creates the start button element
        startButton.id = "start";
        startButton.textContent = "Start";
        document.querySelector("main").append(startButton); // Adding start button in the DOM

        this.createCards(); // Creates card objects
        this.board.init(); // initialize game UI elements
        
        // When start button is clicked, create card objects, creates all game elements in the DOM and remove the start button
        startButton.addEventListener("click", () => {
            startButton.remove();
            this.board.render();
        });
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
    * Verify state of the card, ignore if the player is frozen or if the card is already flipped/matched.
    * Then decide the action to perform (check match / flip card)
    * @param {object} card - Clicked card 
    * @return - none
    */
    clickHandler(card) {
        if (card.isFlipped || this.freeze) return;
        card.flip();

        this.flippedCards.push(card);
        if (this.flippedCards.length == 2) this.verifyMatch();
    };

    /**
    * Checks if the flippeds card are matching.
    * If they are matching, changing theire property value and adding green borders to the card div.
    * If not matching, display the cards and freeze player mooves for 1000ms
    * Then resets "flippedCards" Array.
    * @param - None
    * @return - none
    */
    verifyMatch() {
        if (this.flippedCards[0].name === this.flippedCards[1].name) {
            this.flippedCards.forEach(card => {
               card.match(); 
            });
            this.flippedCards = [];
        } else {
            this.freeze = true;
            
            setTimeout(() => {
                this.flippedCards.forEach(card => {
                    card.flip();
                });

                this.freeze = false;
                this.flippedCards = [];

            }, 1000);
        };
    };
};