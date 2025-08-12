// Step 2: Implement the Car class that follows the Vehicle interface
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Step 3: Implement start method
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Step 4: Create an instance of Car
var myCar = new Car("Toyota", "Corolla", 2022);
// Step 5: Call start method
myCar.start();
