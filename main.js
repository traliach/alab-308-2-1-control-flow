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
  // Predict plant growth for weeks 1, 2, and 3
for (let weeks = 1; weeks <= 3; weeks++) {
    const plantCount = getPlantsAfterWeeks(startingPlants, weeks);
    const usedArea = plantCount * spacePerPlant;
    let action = "";

    if (usedArea > eightyPercent) {
      action = "Prune";
    } else if (usedArea >= fiftyPercent && usedArea <= eightyPercent) {
      action = "Monitor";
    } else {
      action = "Plant more";
    }
    console.log(`Week ${weeks}: ${plantCount} plants, ${usedArea} square meters used, ${action}`);
  // Week 1: 40 plants, 32 square meters used
  // Week 2: 80 plants, 64 square meters used
  // Week 3: 160 plants, 128 square meters used

  // Calculate required area for 100 plants
  const requiredAreaFor100Plants = 100 * spacePerPlant;
  console.log(`Required area for 100 plants: ${requiredAreaFor100Plants} square meters`);
  // Required area for 100 plants: 80 square meters     

  }