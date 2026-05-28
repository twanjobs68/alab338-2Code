//ALAB 338.2 
//Task 1: Define a Base Class
 class Product {
    constructor(name, price) {
        this.name = name;
        this._price = price; // use a private-style backing field
    }

    // Method for description of the product
    description() {
        return `${this.name} costs $${this._price}`;
    }

    // Getter for price
    get price() {
        return this._price;
    }

    // Setter for price (stops negative values)
    set price(newPrice) {
        if (newPrice < 0) {
            console.log("Invalid price. Setting price to 0 instead.");
            this._price = 0;
        } else {
            this._price = newPrice;
        }
    }
}

// TESTING THE CLASS Created
const prod1 = new Product("Laptop", 1200);

// Use description() method
console.log(prod1.description()); // Laptop costs $1200

// Use getter
console.log(prod1.price); // 1200

// Try setting a valid price
prod1.price = 900;
console.log(prod1.description()); // Laptop costs $900

// Try setting an invalid (negative) price
prod1.price = -50;

// Confirm result after setter logic
console.log(prod1.price);       // 0
console.log(prod1.description());  // Laptop costs $0

