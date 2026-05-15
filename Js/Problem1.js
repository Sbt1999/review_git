// Find the names of all breakfast recipes

import fs from 'fs';

const data = JSON.parse(fs.readFileSync('recipes.json', 'utf8'));

console.log(data);

function allBreakfast(data){

    const recipes = recipes.reduce((acc, curr) =>{
        curr.mealType.forEach((meal) =>{
            
            if(mealType === "Breakfast"){
                acc.push(curr.name);
            }
        })
        return acc;
    },[])
    return recipes;
}

console.log(allBreakfast(data));


