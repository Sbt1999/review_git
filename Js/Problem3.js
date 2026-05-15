
// Group the recipes with the tag name

import fs from 'fs';

const data = JSON.parse(fs.readFileSync('recipes.json', 'utf8'));

function recipesWithtagName(data){

    const recipe = recipes.reduce((acc, curr) =>{
        let recipeName = curr.name;
        let arr = [];

        if(!acc.hasOwnProperty(recipeName)){
            curr.tags.forEach((val) =>{
                arr.push(val);
            })
            acc.push({recipeName : recipeName, tags : arr});
        }
        return acc;

    },[])

    return recipe;
}

console.log(recipesWithtagName(data));
