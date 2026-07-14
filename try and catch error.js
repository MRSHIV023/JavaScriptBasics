// try{console.log(a);   // ReferenceError: a is not defined
// }
// catch(error) {
//     console.log("Not Found");   // ReferenceError: a is not defined
// }

try {
    console.log(a); // error
} catch(error) {
    console.log("Error occurred");
}
const country = "India";   // fixed value

let name = "shiv";              // value can change

console.log(country);
console.log(name);

name = "paranoid shiv";                  // changing value

console.log(name);
// console.log("Program still running");