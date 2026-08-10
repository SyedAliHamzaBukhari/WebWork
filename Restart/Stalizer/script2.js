// ----------   Objects

// Advantage of bracket notation is that it allows you to use variables to access properties dynamically:

const person = {
	name: "Alice",
	age: 30,
	city: "Wonderland",
	contact: {
		email: "alice@example.com",
		phone: {
			home: "123-456-7890",
			work: "098-765-4321"
		}
	},
	addresses: [
    	{ type: "home", street: "123 Main St", city: "Anytown" },
    	{ type: "work", street: "456 Market St", city: "Workville" }
    ],
	sayHello: function() {
        return "Hello, my name is " + this.name;
    }
};
let propertyName = "city";      console.log(person[propertyName]); // Wonderland				1.
	// delete person.city ;    		console.log(person) // Result: { name: 'Alice', age: 30 }	2. 
	// console.log(person.hasOwnProperty("job"));     	// Result: false		<- Old			3. 
	// console.log(Object.hasOwn(person, "name")); 		// Result: true			<- New			4.

	// console.log(person.addresses[1].city);    		// Result: "Workville"					5.

	// Primitive (number, bigint, string, boolean, null, undefined, & symbol) data types, simplest data form in JS. These represent single values & are not 'objects'. Primitive values are immutable, once created, value can't be changed. However, reassigning new val to var possible.										6.
	// console.log(person.sayHello()); 					// Result: "Hello, my name is Alice"	7.

	// Regular functions have their own scope, don't have a built-in reference to any particular object. Methods, are bound to their object and can access its properties & methods using this keyword.			  8.

	// 9. Object Constructor
	const num = 42, numObj = Object(num); 				// Creates an object wrapper for num
	console.log(typeof numObj); 						// Result: "object"

	const newObj = new Object(undefined);				console.log(newObj); // {}
	
// /* Q.1) Cargo Manifest Validator 
function normalizeUnits(manifest) {
    const newManifest = { ...manifest };
    if (newManifest.unit === "lb") newManifest.weight = newManifest.weight * 0.45;
    newManifest.unit = "kg";
	
    return newManifest;
}
function validateManifest(manifest) {
    const errors = {};
  
    if (!Object.prototype.hasOwnProperty.call(manifest, "containerId")) errors.containerId = "Missing";
    else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) errors.containerId = "Invalid";
    
    if (!Object.prototype.hasOwnProperty.call(manifest, "destination")) errors.destination = "Missing";
    else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") errors.destination = "Invalid";
  
    if (!Object.prototype.hasOwnProperty.call(manifest, "weight")) errors.weight = "Missing";
    else if (typeof manifest.weight !== "number" || !Number.isFinite(manifest.weight) || manifest.weight <= 0) errors.weight = "Invalid";
    
    if (!Object.prototype.hasOwnProperty.call(manifest, "unit")) errors.unit = "Missing";
    else if (manifest.unit !== "kg" && manifest.unit !== "lb") errors.unit = "Invalid";
    
    if (!Object.prototype.hasOwnProperty.call(manifest, "hazmat")) errors.hazmat = "Missing";
    else if (typeof manifest.hazmat !== "boolean") errors.hazmat = "Invalid";
    
    return errors;
}

function processManifest(manifest) {
    const validationErrors = validateManifest(manifest);
  
    if (Object.keys(validationErrors).length === 0) {
        const normalized = normalizeUnits(manifest);
        console.log(`Validation success: ${normalized.containerId} \nTotal weight: ${normalized.weight} kg`);
    } else {
		console.log(`Validation error: ${manifest.containerId}`);
		console.log(validationErrors);
	}
}
// */

	// JSON: JS Object notation
		// 1. stringify():	  Object to String
			//   JSON.stringify(ojbName, replacer, spacer)    2 & 3 -> optional (to add something, to space the output)
		// 2. JSON.parse(objName): 	  String to Object											9.

		// Optional Chaining op (?.) => Accesses nested properties, returns undefined instead of error if val is missing
		console.log(person?.addresses[1]?.street); // "123 Main St"							   10.
		console.log(person?.addresses[1]?.house);   // undefined [Result (No OC op): Uncaught TypeError]

	// Object Destruction
	// Unpacking values from objects into distinct variables
		const {contact : {email : eMail }, country = "Utopia"}  = person ;
		console.log(eMail, country) ;				// alice@example.com  Utopia
	//	Can: assign diff. var name, use default vars (country), nested destruction				11.

// /*  Q.2)	Record Collection
function updateRecords(records, id, prop, value) {
    if (value === "") {
        delete records[id][prop] ;
        return records ;
    }
    if (prop === "tracks" && value !== "" && !Object.hasOwn(records[id], prop)) {
        let tracks = []
        tracks.push(value) ;
        records[id] = { [prop]: [value] } ;			// For arr val assignment
        return records ;
    }
    else if (Object.hasOwn(records[id], prop)) {
        records[id][prop].push(value) ;
        return records ;
    }
    records[id] = { [prop]: value } ;				// For assigning str val
    return records ;
}
// */

// ----------   Loops

for (variable of iterable) { /* code block */ }
// Note: Only use let, or const for var in a for...of loop

// /*  Q.1)	Traffic Light Sequencer
function runSequence(config, cycles) {
    if (config.phases.length < 1) {
      console.log("No phases found") ; return ;
    }
    else if (config.fault === true) {
        console.log('Faulted phase!') ;   return ;
    }
    for (let i=0 ; i<cycles ; i++) {
      for (let j=0 ; j < config.phases.length ; j++) {
        if (config.phases[j].duration <= 0) {
            console.log('Invalid phase detected') ;
            continue ;
        }
        console.log(`Switching to ${config.phases[j].color} for ${config.phases[j].duration} s`) ;
      }   
    }
}
function generateTimeline(config, cycles) {
    if (config.phases.length < 1) return [] ;
    let num = 0, arr = [] ;
    for (let i=0 ; i<cycles ; i++) {
        for (let j=0 ; j < config.phases.length ; j++) {
            num += config.phases[j].duration ;
            arr.push(num) ;
        }
    }
    return arr ;
} 

runSequence(config1, 1) ;   console.log(generateTimeline(config3, 1))
// */   

// /*  Q.2) Profile Lookup
function lookUpProfile(name, property) {
    for (let i=0 ; i<contacts.length ; i++) {
        if (contacts[i].firstName === name) {
          if (Object.prototype.hasOwnProperty.call(contacts[i], property))  return contacts[i][property];
          else return "No such property" ;
        }
    }
    return "No such contact" ;
}
//  */

// /*  Q.3) Smart Pantry Restocker
function parseShipment(rawData) {
    const seenSkus = new Set(), parsed = [];

    for (const raw of rawData) {
        const [sku, name, qtyStr, expires, zone] = raw.split("|");

        if (seenSkus.has(sku)) continue;
        
        seenSkus.add(sku);
        parsed.push({sku, name, qty: Number(qtyStr), expires, zone: zone || "general" });
    }
    return parsed;
}
function planRestock(pantry, shipment) {
    const pantrySkuSet = new Set(pantry.map(item => item.sku));

    return shipment.map(item => {
        let type;

        if (item.qty <= 0) type = "discard";
        else if (pantrySkuSet.has(item.sku)) type = "restock";
        else type = "donate";
        
        return { type, item };
    });
}
function groupByZone(actions) {
    return actions.reduce((acc, action) => {
        const zone = action.item.zone;
        if (!acc[zone]) acc[zone] = [] ;
        acc[zone].push(action);
        return acc;
    }, {});
}
function clonePantry(pantry) {
    return pantry.map(item => ({ ...item }));
}
// Full Pipeline Execution
const clonedPantry = clonePantry(pantry);
const shipment = parseShipment(rawData);
const actions = planRestock(clonedPantry, shipment);
const groupedResult = groupByZone(actions);

console.log(groupedResult);
//   */

/*  Q.4) Missing Letter Detector
function fearNotLetter(str) {
    let num = str.charCodeAt(0), mun = str.charCodeAt(str.length-1) ;
    for (let i=num ; i<=mun ; i++) {
        if (String.fromCharCode(i) !== str[i-num]) return String.fromCharCode(i) ;
    }
    return undefined ;
}
// */