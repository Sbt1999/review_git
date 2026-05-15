// Group the recipes with difficulty and cuisine


import fs from 'fs';

const data = JSON.parse(fs.readFileSync('recipes.json', 'utf8'));

function difficultyandCuisine(data){

    const recipes = recipes.reduce((acc, curr)=>{

        let diff = curr.difficulty;
        let cu = curr.cuisine;
        acc.push({difficulty: diff, cuisine: cuis})

        return acc;

    }, []);

    return recipes;
}

console.log(difficultyandCuisine(data));
