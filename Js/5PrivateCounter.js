/**
 * 
Implement createCounter(initialValue = 0). It should return an object 
with increment(), decrement(), reset(), and value() 
methods. The internal count must not be accessible or modifiable from outside.

*/

import { count, log } from "node:console";


function createCounter(num = 0){
    let count = num;

    return{

        increment(){
            let ans = count++;
            return count;
        },
    
        value(){
            let ans =  count;
            return ans;
        },
    
        decrement(){
            let ans = --count;
            return ans;
        },
        reset(){
            count = num;
            return count;
        }
    };

}

const counter = createCounter(5);

counter.increment(); // 6
counter.increment(); // 7
counter.value();     // 7
counter.decrement(); // 6
counter.reset();     // 5
counter.count;       // undefined  (no direct access)


console.log(counter.increment());
console.log(counter.increment());

console.log(counter.value());

console.log(counter.decrement());
console.log(counter.reset());
console.log(counter.count);





