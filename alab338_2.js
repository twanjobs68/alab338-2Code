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
/********************************************************** */
//TASK 2 - Static Members
class Product {
    // Static property to track number of products created
    static count = 0;

    constructor(name, price) {
        this.name = name;
        this._price = price;

        // Increment count each time a new instance is created
        Product.count++;
    }

    // Method to description the product
    description() {
        return `${this.name} costs $${this._price}`;
    }

    // Getter for price
    get price() {
        return this._price;
    }

    // Setter for price with validation
    set price(newPrice) {
        if (newPrice < 0) {
            console.log("Invalid price. Setting price to 0 instead.");
            this._price = 0;
        } else {
            this._price = newPrice;
        }
    }

    //Static method to display total product count
    static printCount() {
        console.log(`Total products created: ${Product.count}`);
        return Product.count;
    }
}

// -------------------- TESTING --------------------

const prod1 = new Product("Laptop", 1200);
const prod2 = new Product("Phone", 800);
const prod3 = new Product("Tablet", 500);

// Test description()
console.log(prod1.description()); // Laptop costs $1200
console.log(prod2.description()); // Phone costs $800

// Test getter
console.log(prod2.price); // 800

// Test setter (valid update)
prod2.price = 750;
console.log(prod2.description()); // Phone costs $750

// Test setter (invalid update)
prod3.price = -100;

// Check final values
console.log(prod3.price); // 0

// Static method test
Product.printCount(); // Total products created: 3

// Direct access to static property (also valid)
console.log(Product.count); // 3

