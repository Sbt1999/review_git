// Find the recipe with highest and lowest cooking time for each 
// cuisine



import fs from 'fs';

const data = JSON.parse(fs.readFileSync('recipes.json', 'utf8'));

function highestAndLowest(data){

    const recipe = recipes.reduce((acc, curr)=>{
        let highestCookingTime = curr.prepTimeMinutes;
        let lowestCookingTime = curr.cookTimeMinutes;

        let cousineName = curr.name;

        if(!acc.hasOWnProperty(cousineName)){
            acc.push({name : cousineName, higest: highestCookingTime, lowest: lowestCookingTime});
        }

        return acc;
    }, []);
    return recipe;
}

console.log(highestAndLowest(data));
