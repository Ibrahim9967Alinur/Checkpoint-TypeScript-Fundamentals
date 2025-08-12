// Step 1: Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void; // method that returns void
}

// Step 2: Implement the Car class that follows the Vehicle interface
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Step 3: Implement start method
  start(): void {
    console.log("Car engine started");
  }
}

// Step 4: Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);

// Step 5: Call start method
myCar.start();
