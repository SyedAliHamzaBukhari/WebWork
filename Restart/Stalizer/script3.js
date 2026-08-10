// Linters: Scan code for errors, risky patterns, and style problems, to catch issues early.
// Formatters: Automatically standardize code style (spacing, line breaks, commas, quotes)

// Closures: Func. having access to variables in its outer enclosing lexical scope, even after outer func. has returned.
function createCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

let counter = createCounter();
console.log(counter());         console.log(counter()); // Result: 1    2

// filter(): Removes falsy values (which include [false, null, 0, NaN, undefined, ""])
function bouncer(arr) {
  return arr.filter(item => item);
}









/*   Q.1) Largest Number Finder in a 2D array
function largestOfAll(arr) {
    let result = [] ;
    arr.forEach(row => row.sort((a, b) => a - b));      //  <---    <---
    for (let i=0 ; i<arr.length ; i++) { 
        result.push(arr[i][3]) ;
    }
    return result ;
}
// */

/*   Q.2) First Element Finder
// Instructions: Function Parameters: arr, func | Return 1st arr element passing truth test | All Fail return undefined
function findElement(arr, func) {
    for (let i=0 ; i<arr.length ; i++) {
        if (func(arr[i]) === true) return arr[i]
    }
    return undefined ;
}
console.log(findElement([1, 3, 5, 8, 9, 10], function(num) {return num % 2 === 0;})) ; 
// */

/*   Q.3) Pyramid Generator
function pyramid(str, int, bool) {
    let result = "\n";
    if (!bool) {
        for (let i = 1; i <= int; i++) {
            result += " ".repeat(int - i);
            result += str.repeat(2 * i - 1);
            result += "\n";
        }
    } else {
        for (let i = int; i >= 1; i--) {
            result += " ".repeat(int - i);
            result += str.repeat(2 * i - 1);
            result += "\n";
        }
    }
    return result;
}
// */

/*   Q.4) Fib Sum Calculator
function sumFibs(num) {
    let result = 0, a=1, b=1 ;
    
    while (a <= num) {
        if (a % 2 != 0) result += a ;
        [a, b] = [b, a+b]               // Swaps values
    }
    return result ;
}
sumFibs(1000)
// */

// /*  Q.5) Element Skipper
// Func. iterates through arr and remove elements starting from the first one until func returns true for an element
function dropElements(arr, func) {
  return arr.slice(arr.findIndex(func) === -1 ? arr.length : arr.findIndex(func));
}
// */