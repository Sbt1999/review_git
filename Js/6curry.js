/**

6 — curry
Implement curry(fn) such that all of these work for a function of fixed arity:
*/


function curry(fn){
    const arity = fn.length;


    return function curried(...args){
        if(args.length >= arity){
            return fn(...args);
        }
        else{
            return function (...nextArgs){
                return curried(...args, ...nextArgs);
            }
        }
    }
}

const sum = (a, b, c) => a + b + c;
const cSum = curry(sum);

console.log(cSum(1)(2)(3));   // 6
console.log(cSum(1, 2)(3));   // 6
console.log(cSum(1)(2, 3));   // 6
console.log(cSum(1, 2, 3));   // 6