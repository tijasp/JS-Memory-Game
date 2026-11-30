export class Card {
    /**
    * Card object constructor
    * @param {string} name - Card name
    */
    constructor(name) {
        this.name = name;
        this.isFlipped = false;
        this.isMatched = false;

        this.element = document.createElement("div");
    };

     /**
    * Invert Boolean value of isFlipped property
    */
    flip() {
        this.isFlipped = this.isFlipped === true ? false : true;
    }
};