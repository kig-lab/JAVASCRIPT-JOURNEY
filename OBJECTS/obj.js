const car={
    brand:"BMW",
    model:"X5",
    start: function() // method
    {
        console.log("Engine started!");
    }
};
// Accessing object properties
console.log(car.brand); // Output: BMW
console.log(car.start()); // Output: Engine started!