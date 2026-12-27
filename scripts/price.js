var Price = class Price {
    constructor(value) {
        this.amount = parseInt(value, 10);
    }

    isBetween(min, max) {
        return this.amount >= min && this.amount <= max;
    }

    compareTo(other) {
        return this.amount - other.amount;
    }
};