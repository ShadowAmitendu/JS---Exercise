// Question: 9. Switch case: Write a JavaScript function that determines the type of a vehicle based on its type code.The type codes are:
// - 1: Car
// - 2: Truck
// - 3: Motorcycle
// - 4: Bus
// - 5: Taxi
// If the type code is not recognized, the function should return "Unknown vehicle type".

function getVehicleType(code) {
    switch (code) {
        case 1: return "Car";
        case 2: return "Truck";
        case 3: return "Motorcycle";
        case 4: return "Bus";
        case 5: return "Taxi";
        default: return "Unknown vehicle type";
    }
}

console.log(getVehicleType(3)); 
