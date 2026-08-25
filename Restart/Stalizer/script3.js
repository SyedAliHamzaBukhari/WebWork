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

let counter = createCounter();   console.log(counter());         console.log(counter()); // Result: 1    2

// filter(): Removes falsy values (which include [false, null, 0, NaN, undefined, ""])
function bouncer(arr) {
  return arr.filter(item => item);
}

// arguments Object: **array-like object**
    // Contains "all values passed to the func". Accessing values: arguments[0], arguments[1]. 
    // "Not a true array", so methods like .map() & .filter() etc. aren't directly available. 

function sum() { console.log(arguments[0], arguments[1]); } ;   sum(10, 20); // 10 20

// Rest Parameters (...): **real array**
    // Collected values support normal array methods like `.reduce()`, `.map()`, etc.
    // There can only be 1 rest parameter per function definition.

// reduce(): Reduces an array to a single value
// Format:
    // reduce((accumulator, currentValue) => accumulator + currentValue, 0)

    // In the reduce method, what is the accumulator ? The current element being processed
    // Result if initial val isn't provided to the method? Uses 1st element of arr as i.value
function sum(...numbers) { return numbers.reduce((a, b) => a + b, 0); } ;   console.log(sum(10, 20, 30)); // 60









// /*   Q.1) Largest Number Finder in a 2D array
function largestOfAll(arr) {
    let result = [] ;
    arr.forEach(row => row.sort((a, b) => a - b));      //  <---    <---
    for (let i=0 ; i<arr.length ; i++) { 
        result.push(arr[i][3]) ;
    }
    return result ;
}
// */

// /*   Q.2) First Element Finder
// Instructions: Function Parameters: arr, func | Return 1st arr element passing truth test | All Fail return undefined
function findElement(arr, func) {
    for (let i=0 ; i<arr.length ; i++) {
        if (func(arr[i]) === true) return arr[i]
    }
    return undefined ;
}
console.log(findElement([1, 3, 5, 8, 9, 10], function(num) {return num % 2 === 0;})) ; 
// */

// /*   Q.3) Pyramid Generator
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

// /*   Q.4) Fib Sum Calculator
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

// /*  Q.6) Random String Generator
function generatePassword(len) {
    let password = "", str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    for (let i=0 ; i<len ; i++) { password += str[Math.floor(Math.random() * str.length)] ; }
    return password ;
}
// */

// /*  Q.7) Unique Sorted Union: 
// Return a new arr with unique vals from arg arrs, order on 1st found basis in args. 
function uniteUnique(...arr) {
    let ar = [...new Set(arr[0])] ;
    for (let i=1 ; i<arr.length ; i++) {
        for (let j=0 ; j<arr[i].length ; j++) {
            if (ar.includes(arr[i][j])) continue ;
            ar.push(arr[i][j])
        }
    }
    return ar ;
}
console.log(uniteUnique([1, 3, 2, 3], [5, 2, 1, 4], [2, 1])) ;     // [ 1, 3, 2, 5, 4 ]
// */

// /*  Q.8) Object-based Value conversion 
function convertHTML(str) {
        const obj = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&apos;'
    };

    for (const key in obj) {
        str = str.replaceAll(key, obj[key]);
    }
    return str;
}
// */

// /*  Q.9) Library Manager
function getBookInformation(catalog) {          // Book and Author name
  return catalog.map(book => `${book.title} by ${book.author}`).join("\n");
}
function getBookSummaries(catalog) {            // Book summaries
  return catalog.map((book) => book.about).join("\n");
}
function getBooksByAuthor(catalog, author) {    // Books of 1 Author
  return catalog.filter((book) => book.author === author);
}
function getTotalPages(catalog) {               // No. of Pages
    let t = catalog.reduce((acc, curr) => acc + curr.pages, 0) ;
    return t ;
}
// */
