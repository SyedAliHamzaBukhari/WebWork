// 1. Temporal Dead Zone: Area in code file where a variable is inaccessible as it's not declared yet
// console.log(src) ;

//     here src is in tdz: 3-5

let src="script.js" ;

// 2. Hoisting: JS moves declarations to top of their scope (i.e.: line-1) before code execution
      // line-6 breakdown:
         // let src ;     or     let src=undefined ;    <- Hoisted (Case of functions, both func and its body are H..)
         // src="script.js" ;
      // Therefore, console gives "ReferenceError" instead of Undefined      <- let & const
      //            console gives "Undefined" instead of ReferenceError      <- var

// 3. Const case
      // Case-1
      const man = { name: "Haider"} ;
      // man = "Hyder";    // TypeError: Assignment to constant variable. (updation of ref. !allowed)
      man.name = "Hyder" ; // Allowed, as we're !changing reference of object 
      // Case-2
      const nst = { a: 1, b: { c: 2 }} ;
      Object.freeze(nst) ; // freeze: makes only 1st level properties immutable
      nst.a = 5 ;          // Fails in both strict (Typerror) & non-strict modes
      nst.b.c = 5 ;        // Allowed, as 2nd level property is still mutable
      // console.log(nst) ;

// 4. Data Types
      // Primitive    : string, number, boolean, null, undefined, symbol, bigint
         // Null vs Undefined
         // 1. Explicit assignment of no value in null, no assignment in undefined ( let a; )
         // 2. Typeof null = object (bug), Typeof undefined = undefined

         // Bigint (Integers < 2^53 -1)
         let Bigint = Number.MAX_SAFE_INTEGER ;   // console.log(Bigint); // Limit for proper int rep., JS
         let a= Bigint + 6 ;   // console.log(a);   // Unexpected results, accuracy compromised
         a= BigInt(a) + 5n ;   // console.log(a);   // Convert to BigInt before operation with n-literal

         // Symbols: Unique identifiers used as object property keys
         let sym1 = Symbol("ID"), sym2 = Symbol("ID") ;
         // console.log(sym1 === sym2) ;   // Symbols with even same description are unique
         let obj = {
            class : "symbol", method : "objectify", id : 1
         }; let id1 = 2 ;   obj[id1] = Symbol("ID-1") ; // Unique property with key '2' added
         // console.log(obj) ;
      // Non-Primitive: object (arrays, functions, objects) 
      // Reference type: stored & accessed by reference (memory address)

      // JS supports dynamic typing: variable type determined at runtime based on assigned value, like in .cpp values are assigned based on data type.

// 5. typeof quirks
      // console.log(typeof null, "\t", typeof NaN, "\t", NaN === NaN, "\t", 0 == false) ;
      // console.log(1 == "1", "\t", 1 === "1")
      // []+[] = '', "" + '' = '', 1 + '1' = '11'

      // 0, null, NaN, undefined, '', document.all <- false values in bool context
      // Check: !!NaN = false, similarly for all above

      // Strict Checks: ===, !==     |     Loose Checks: ==, != (type coercion)

      // Instanceof operator works with reference (non-primitive) types only 
      // console.log([] instanceof Array, "\t", {} instanceof Object, "\t", null instanceof Object) ;

// 6. Mini Game
function rps(choice) {
      let options = ['r', 'p', 's'] ;
      let rand = options[Math.floor(Math.random() * options.length)]

      console.log("User Choice:", choice, "\nComputer choice:", rand) ;
      if (choice == rand) console.log("\nIt's a Tie") ;
      else if (choice != rand) {
         if      (choice == 'r' && rand == 'p') console.log('You Lose') ;
         else if (choice == 'r' && rand == 's') console.log('You Win')  ;
         else if (choice == 'p' && rand == 'r') console.log('You Win')  ;
         else if (choice == 'p' && rand == 's') console.log('You Lose') ;
         else if (choice == 's' && rand == 'r') console.log('You Lose') ;
         else if (choice == 's' && rand == 'p') console.log('You Win')  ;
      }
};

// rps('r') ;

// 7. Functions
// Type-1: function declaration
function no_of_digits(num) {
      let count= 0 ; 
      while (num > 0) {
         num = Math.floor(num/10) ;
         count++ ;
      }  return count ;
}

// Type-2: fuunction expression
let no_of_digits = function (num) {
      let count= 0 ; 
      while (num > 0) {
         num = Math.floor(num/10) ;
         count++ ;
      }  return count ;
}

// Type-3: Arrow function
let no_of_digits = (num)=>{
      let count= 0 ; 
      while (num > 0) {
         num = Math.floor(num/10) ;
         count++ ;
      }  return count ;
}

//  console.log(no_of_digits(123456)) ;   // <- Same call method for all types 

// Notes:
      // 1. args in func. call      2. params in func. def.       3. Default params as in .cpp/.py
      // 4. Rest params: function f(...args){} <- args as arr of all passed args (like varargs in .java)
      // 5. Arrow func. don't have their own 'this' context, inherit from parent scope
      // 6. Hoisting works only with func. decl., not with func. expr. or arrow func.
      // 7. 

function operate(x) {   // Currying: 
  return function (y) { 
    return x * y ; };
}

const double = operate(2) ;
console.log(operate(3)(double(4))) ;

// 1. indexOf(input) function: returns 1st idx of occuring input in str, -1 if !found   --> Case-Sensitive
// 2. stringName.charCodeAt(idx) returns ASCII representation    |String.fromCharCode(ASCII) vice-versa
// 3. stringName.includes(str) bool check		stringName.slice(sIdx, eIdx) returns subStr S - (E-1) E !req parameter
// 4. "hello".toUpperCase → "HELLO", "Hello"[0].toLowerCase → "h"| Applied to entire string or single chars
// 5. str_name.replace(old_str, new_str) replaces 1st occurrence | .replaceAll(``, ``) name tells the rest

// Unary Operators
/*  const str = '42', strToNum = +str, strToNegativeNum = -str;
	console.log(strToNum/strToNegativeNum, typeof str, typeof strToNum); //  42/-42	 string   number
  
	let userInput;
	if (userInput || 'Guest') { console.log('A user is present');} else {console.log('No user detected');}
	∵, userInput wasn't assigned a value, it's currently undefined. IF checks either userInput or 'Guest' are truthy. ∵ Guest is true in a boolean context, string A user is present will be logged.

    console.log(isNaN(NaN), isNaN(undefined), isNaN({}), isNaN(true), isNaN(null)); // true  true  true  false  false

	1. parseFloat(): parses a str arg & returns a float. Extracts a no. from str start, even it contains non-numeric chars ahead.	
	console.log(parseFloat("3.14"));     // 3.14	Similarly, "3.14 abc" => 3.14 | "3.14.5" = 3.14
	console.log(parseFloat("abc 3.14")); // NaN		If it can't find a valid no. at start, it returns NaN (Not a Number)
	2. parseInt(): All same as above just put Int in place for float (everywhere)
	
	=> Both ignore leading 'whitespaces': console.log(parseFloat("  3.14"), parseInt("  42"));  // 3.14  42    
*/

// Functions
let booWho = (arg) => {
      return typeof arg === "boolean" ;
}
function maskEmail(email) {
      let n = email.indexOf('@');
      let c = email.slice(1, n-1), d = email.slice(n-1);
      let l = c.length;
      let p = '*'.repeat(l);
      email = email[0] + p + d ;
      return email ;   // Ex: log(maskEmail("apple.pie@example.com")) => a*******e@example.com
}
function cardCounter (card) {
      if ([2, 3, 4, 5, 6].includes(card)) count++ ;
      else if ([7, 8, 9].includes(card)) count = count ;
      else if ([10, 'A', 'J', 'K', 'Q'].includes(card)) --count ;
      if (count > 0) return `${count} Bet` ;
      return `${count} Hold`
}
function confirmEnding(strc, stra) {	// Q. Return true if 1st str ends with 2nd str, false otherwise
      let l = stra.length ;			// Don't use .endsWith(); use JS substring methods for result.
      let c = strc.slice(-l) ;            // Calling slice() without arguments returns a copy of entire arr
      if (c === stra) return true ;
      return false ;
}

// Arrays

let numbers = [1, 2, 3, 4, 5] ;
let [a, , b, ...rest] = numbers ;
// console.log(a, b, rest) ;  1 3 [4, 5]

let fruits = ["apple", "banana", "orange", "grape"];
let [first, ...rest, last] = fruits;
// console.log(first, rest, last);  	SyntaxError.

// ----------	splice(start, end, ...items)

// Allows to +/- elements from any arr pos. Return value = arr of items removed. If none removed, return empty arr.
	// start: idx to begin modifying arr, end: No. of elements to remove. 'end' omittion leads to Line-212

	let fruits = ["apple", "banana", "orange", "mango", "kiwi"];	// Remove from mid
	let removed = fruits.splice(2, 2);	// starts at index 2 & removes 2 elements

	console.log(fruits);  // ["apple", "banana", "kiwi"]	
	console.log(removed); // ["orange", "mango"]

	let colors = ["red", "green", "blue"];
	colors.splice(1, 0, "yellow", "purple");	// starts at idx 1, removes 0 elements, and inserts yellow & purple
	console.log(colors); // ["red", "yellow", "purple", "green", "blue"]

	let numbers = [1, 2, 3, 4, 5];   numbers.splice(1, 2, 6, 7, 8);   console.log(numbers); // [1, 6, 7, 8, 4, 5]

	let original = [1, 2, 3, 4, 5];  let copy = [...original];   		copy.splice(2, 1, 6);
	console.log(original); // [1, 2, 3, 4, 5]
	console.log(copy);     // [1, 2, 6, 4, 5]

	let fruits = ["apple", "banana", "orange", "mango"];	// Remove 1 element with known idx
	let indexToRemove = fruits.indexOf("orange");
	if (indexToRemove !== -1) fruits.splice(indexToRemove, 1); // Result: ["apple", "banana", "mango"]

	let array = [1, 2, 3, 4, 5];	array.splice(0);	// Result: []
// ----------

let arr = [1, 2, 3, 4, 5];    arr.splice(2, 0, 6, 7);	console.log(arr);	// [1, 2, 6, 7, 3, 4, 5]

// Q. Which of the following splice() calls would remove number 3 from the array?
let arr = [1, 2, 3, 4, 5];	// arr.splice(2, 1)
