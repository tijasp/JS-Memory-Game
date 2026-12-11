export class Board {
    main = document.querySelector("main");

    /**
    * Board object, used to manipulate DOM elements of the game board.
    * @param {Array} cards - Array with all card objects
    * @return - none
    */
    constructor(cards, game) {
        this.cards = cards; // all cards object
        this.game = game; // Current game object
    };

    /**
    * Creates and append all game elements (Sections / Stats / Cards)
    * @param - None
    * @return - none
    */
    render() {
        this.main.innerHTML = ""; // Resets main

        this.statsContainer = document.createElement("section");
        this.statsContainer.className = "statsSection";

        this.cardContainer = document.createElement("section");
        this.cardContainer.className = "cardSection";

        this.overlay = document.createElement("div");
        this.overlay.className = "overlay";
        this.winMessage = document.createElement("div");
        this.winMessage.className = "winMessage";

        this.movesStatsContainer = document.createElement("h2");
        this.movesStatsContainer.innerText = "Moves: ";
        this.movesCount = document.createElement("span");
        this.movesCount.className = "blue-text";
        this.movesCount.innerText = "0";

        this.bestScoreContainer = document.createElement("h2");
        this.bestScoreContainer.innerText = "Best score: ";
        this.bestScoreDisplay = document.createElement("span");
        this.bestScoreDisplay.className = "green-text";
        this.bestScoreDisplay.innerText = this.game.bestScore;

        this.movesStatsContainer.append(this.movesCount);
        this.bestScoreContainer.append(this.bestScoreDisplay);

        this.statsContainer.append(this.movesStatsContainer);
        this.statsContainer.append(this.bestScoreContainer);

        this.main.append(this.statsContainer);
        this.main.append(this.cardContainer);
        
        this.cards.forEach(card => {
            this.cardContainer.append(card.element);
        });
    };

    /**
    * Updates the displayed moves count
    * @param {Number} count - Actual moves count
    * @return - none
    */
    updateMovesCount(count) {
        this.movesCount.textContent = count;
    };

    /**
    * Updates the displayed Best score
    * @param {Number} newBest - New best score
    * @return - none
    */
    updateBestScore(newBest) {
        this.bestScoreDisplay.textContent = newBest;
    };

    /**
    * Creates popup on winning that shows stats of the game, and a play again button
    * @param {Number} score - Actual game score
    * @param {Number} bestScore - New best score
    * @return - none
    */
    displayWinMessage(score, bestScore) {
        this.winMessage.innerHTML = `
            <h2>Congratulations 🎉</h1>
            <img src="assets/trophy.webp" alt="Trophy illustration">
            <div>
                <h3>Score: <span class="blue-text">${score}</span></h2>
                <h2>Best score: <span class="green-text">${bestScore}</span></h2>
        </div>`;

        this.restartButton = document.createElement("button");
        this.restartButton.id = "restart";
        this.restartButton.className = "blueButton";
        this.restartButton.textContent = "Play again";

        this.restartButton.addEventListener("click", () => {
            this.overlay.remove();
            this.game.newGame();
        });

        this.winMessage.appendChild(this.restartButton);
        this.overlay.appendChild(this.winMessage);
        this.main.appendChild(this.overlay);
    };
};