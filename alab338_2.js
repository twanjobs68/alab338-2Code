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

// Task 3: Create a Subclass - Good example of inheritance and method overriding
class Product {
    static count = 0;

    constructor(name, price) {
        this.name = name;//name is a public property that can be accessed and modified directly on instances of the Product class. It represents the name of the product and is intended to be used as a simple, straightforward property without any special logic or validation associated with it.
        this._price = price;//_price is used to store the actual price value, while price is the name of the getter/setter pair that provides controlled access to this value. This is a common convention to avoid naming conflicts between the property and its accessor methods.

        Product.count++;
    }

    description() {
        return `${this.name} costs $${this._price}`;// The description method provides a way to get a string representation of the product, including its name and price. It uses the _price property directly to ensure that it reflects the actual stored value, regardless of any logic that might be present in the getter or setter for price.
    }

    get price() {
        return this._price;// The getter allows you to access the price value while keeping the actual storage (_price) private. This way, you can add logic in the setter to validate or modify the price before it is stored, without affecting how you access it through the getter.
    }

    set price(newPrice) {
        if (newPrice < 0) {
            console.log("Invalid price. Setting price to 0 instead.");
            this._price = 0;// The setter allows you to control how the price is set. In this case, it checks if the new price is negative and, if so, it sets the price to 0 and logs a message. This ensures that the price of a product cannot be negative, which might be a business rule you want to enforce.
        } else {
            this._price = newPrice;// If the new price is valid (not negative), it simply updates the _price property with the new value. This allows you to maintain control over the price while still providing a simple interface for setting it through the price property.
        }
    }

    static printCount() {
        console.log(`Total products created: ${Product.count}`);
        return Product.count;// The static method printCount provides a way to access the total number of Product instances created. It can be called directly on the Product class without needing an instance, and it returns the current count of products. This is useful for tracking how many products have been created throughout the application.
    }
}

// ---------------- BOOK CLASS ----------------

class Book extends Product {
    constructor(name, price, author) {
        super(name, price); // call parent constructor
        this.author = author;// The author property is specific to the Book subclass and is initialized in the constructor after calling super() to ensure that the name and price properties are properly set up by the parent Product class.
    }

    // Override description()
    description() {
        return `${this.name} by ${this.author} costs $${this._price}`;// The description method is overridden in the Book subclass to provide a more specific string representation that includes the author of the book. It still uses the _price property directly to ensure it reflects the actual stored price, and it adds the author's name to the output for a more complete description of the book product.
    }
}

// ---------------- TESTING ----------------

const prod1 = new Product("Laptop", 1200);
const prod2 = new Product("Phone", 800);

const book1 = new Book("1984", 15, "George Orwell");
const book2 = new Book("The Hobbit", 25, "J.R.R. Tolkien");

// Test Book description()
console.log("Book description: " + book1.description()); // 1984 by George Orwell costs $15
console.log("Book description: " + book2.description()); // The Hobbit by J.R.R. Tolkien costs $25

// Test inherited getter/setter
console.log("Price of book: " + book1.price); // 15

book1.price = 20;
console.log("Updated book description: " + book1.description()); // updated price reflected

book2.price = -10; // triggers setter rule
console.log("Price of book2: " + book2.price); // 0

// Testing static count (shared between Product/Book)
Product.printCount(); // Total products created: 4

// Check static property 
console.log("Total Products: " + Product.count); // 4

//Task 4: Using Class Instances-Good
/*********************************   */

class Product {
    static count = 0;

    constructor(name, price) {
        this.name = name;
        this._price = price;// use a private-style backing field to store the actual price value, while price is the name of the getter/setter pair that provides controlled access to this value. This is a common convention to avoid naming conflicts between the property and its accessor methods.

        Product.count++;
    }

    description() {
        return `${this.name} costs $${this._price}`;// The description method provides a way to get a string representation of the product, including its name and price. It uses the _price property directly to ensure that it reflects the actual stored value, regardless of any logic that might be present in the getter or setter for price.
    }

    get price() {
        return this._price;// The getter allows you to access the price value while keeping the actual storage (_price) private. This way, you can add logic in the setter to validate or modify the price before it is stored, without affecting how you access it through the getter.
    }

    set price(newPrice) {
        if (newPrice < 0) {
            console.log("Invalid price. Setting price to 0 instead.");// The setter allows you to control how the price is set. In this case, it checks if the new price is negative and, if so, it sets the price to 0 and logs a message. This ensures that the price of a product cannot be negative, which might be a business rule you want to enforce.
            this._price = 0;// If the new price is valid (not negative), it simply updates the _price property with the new value. This allows you to maintain control over the price while still providing a simple interface for setting it through the price property.
        } else {
            this._price = newPrice;// If the new price is valid (not negative), it simply updates the _price property with the new value. This allows you to maintain control over the price while still providing a simple interface for setting it through the price property.
        }
    }

    static printCount() {
        console.log(`Total products created: ${Product.count}`);
        return Product.count;
    }
}

// ---------------- BOOK CLASS ----------------

class Book extends Product {
    constructor(name, price, author) {
        super(name, price); // call parent constructor
        this.author = author;// The author property is specific to the Book subclass and is initialized in the constructor after calling super() to ensure that the name and price properties are properly set up by the parent Product class.
    }

    // Override description()
    description() {
        return `${this.name} by ${this.author} costs $${this._price}`;// The description method is overridden in the Book subclass to provide a more specific string representation that includes the author of the book. It still uses the _price property directly to ensure it reflects the actual stored price, and it adds the author's name to the output for a more complete description of the book product.
    }
}
/***********************************/
const prod1 = new Product("Laptop", 1200);
const prod2 = new Product("Phone", 800);

const book1 = new Book("1984", 15, "George Orwell");
const book2 = new Book("The Hobbit", 25, "J.R.R. Tolkien");

// 1. Use setter to change book price
book1.price = 20;        // valid update
console.log(book1.price); // getter confirms update → 20

book2.price = -10;       // invalid price update
console.log(book2.price); // should be 0

// 2. Show description() differences
console.log(prod1.description()); // Laptop costs $1200
console.log(prod2.description()); // Phone costs $800

console.log(book1.description()); // 1984 by George Orwell costs $20
console.log(book2.description()); // The Hobbit by J.R.R. Tolkien costs $0

// 3. Show Book-difference)
console.log("Book vs Product comparison:");
console.log(prod1.description());
console.log(book1.description());

// 4. Static count accessed through both Product and Book
console.log(Product.count); // total count (shared)
console.log(Book.count);    // same value (inherited static property)

// 5. Call static method from subclass to get total count
Book.printCount(); // Total products created: 4

// 6. Everything is consistent, static count reflects all instances created from both classes
console.log(`Final count (Product): ${Product.count}`);
console.log(`Final count (Book): ${Book.count}`);

//Task 5: Classes vs Constructor Functions (conceptual)
// /*JavaScript class syntax is essentially a cleaner, more structured layer on top of the older 
// prototype-based system—it doesn’t replace prototypes, it just hides some of the complexity.

// If you were using the older approach, you would define something like a constructor function 
// for Product, and then attach shared methods (like description) to Product.prototype. That ensures 
// all instances share the same function instead of creating a new copy each time. Getters and setters 
// would also be defined using Object.defineProperty on the prototype, which is more verbose and harder to read.

// When you write:

// class Product { ... }

// JavaScript still internally does something very similar:

// nstructor method becomes the function that creates objects.
// Methods like description() are placed on Product.prototype.
// Instances created with new Product() still use prototype chaining under the hood.

// So even though the syntax looks like traditional OOP from languages like Java or C#, 
// it’s still fundamentally prototype-based inheritance.

// Inheritance with extends also maps directly to prototype chaining:

// Book extends Product means Book.prototype is linked to Product.prototype
// super() is basically calling the parent constructor function in that chain

// The key takeaway is:

// JavaScript classes are mostly “syntax sugar” over prototypes, making the same underlying 
// system easier to read, write, and reason about.

// Once you understand this relationship, concepts like inheritance, method sharing, and 
// static properties make a lot more sense because they’re all just different ways of 
// managing the same prototype chain behavior.*/

//MY ANSWER:
//I haven’t used the older way of constructing functions or prototypes so I don’t 
// have an opinion on how the class syntaxes I used relate to the older way of 
// creating objects with constructor functions and prototypes.









