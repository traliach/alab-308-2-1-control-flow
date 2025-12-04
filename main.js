// ======================
// Part 1: Growing Pains
// ======================

// Calculate basic garden values
const PI = 3.1415;
const radius = 5;
const spacePerPlant = 0.8;
const startingPlants = 20;

// Calculate total area of the garden
const gardenArea = PI * radius * radius;

// Show garden area in the console
console.log(`Garden area: ${gardenArea} square meters`);

// Garden area: 78.53750000000001 square meters

// Calculate thresholds for 50% 
const fiftyPercent = gardenArea * 0.5;

console.log(`50% of the garden area: ${fiftyPercent} square meters`);

//Calculate 80% of the garden area
const eightyPercent = gardenArea * 0.8;

console.log(`80% of the garden area: ${eightyPercent} square meters`);

//80% of the garden area: 62.83 square meters 

// Function to calculate number of plants after a certain number of weeks
function getPlantsAfterWeeks(startingCount, weeks) {
    return startingCount * (2 ** weeks);
  }
  // Example usage: