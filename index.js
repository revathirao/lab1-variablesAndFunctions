// Task 1: Flexible String Manipulation with Functions
// Create a function called formatFullName that takes two parameters 
// : firstName and lastName. The function should 
// return the full name in the format lastName, firstName.

// function formatFullName(firstName, lastName) {

//   return lastName + " " + firstName
// }
// let fullName = formatFullName("Revathi", "Rao")
// console.log(fullName)
// _________________________________________________________________

// Format the firstName and lastName so that the first letter of each 
// is always capatilized.

// function capitalFirstLastName(fName, lName) {

//   let fNamefirstLetterCapital = fName.charAt(0).toUpperCase() + fName.slice(1)
//   let lNamefirstLetterCapital = lName.charAt(0).toUpperCase() + lName.slice(1)
//   return fNamefirstLetterCapital + " " + lNamefirstLetterCapital
// }

// let firstLetterCapital = capitalFirstLastName("revathi", "rao")
// console.log(firstLetterCapital)
// _________________________________________________________________________

//  Add a condition that checks if either  the first or last
//   name is missing. If so, return a string saying “Invalid name input.”

// function missingFirstOrLastName(fName, lName) {
//   if (fName.trim() === "" || lName.trim() === "") {
//     return "Invalid name input.";
//   } else {
//     return fName + " " + lName;
//   }
// }

// console.log(missingFirstOrLastName("", "rao"));
// console.log(missingFirstOrLastName("revathi", ""));
// console.log(missingFirstOrLastName("revathi", "rao")); 
// _____________________________________________________________________
// ___________________________________________________________________________

// Task 2: Mathematical Operations with Multiple Parameters
// Write a function called calculateTotalCost that takes three parameters: price, quantity, and taxRate.
// The function should calculate the total cost of items, including tax. Use the formula: totalCost = (price * quantity) * (1 + taxRate).
// Ensure that price, quantity, and taxRate are all valid numbers. If any are invalid, return a string: “Invalid input.”

// function calculateTotalCost(price, quantity, taxRate) {

//   if (!isNaN(price) && !isNaN(quantity) && !isNaN(taxRate)) {
//     console.log("Valid number")
//     let totalCost = (price * quantity) * (1 + taxRate)
//     return totalCost

//   } else {
//     return "InvalidValid number"
//   }
// }
// console.log(calculateTotalCost(20, 5, 0.07));
// console.log(calculateTotalCost(20, "as", 0.07));

// ______________________________________________________
// ______________________________________________________

// Task 3: Functions with Conditional Logic
// Write a function called checkEligibility that takes two parameters: age and isEmployed. The function should check if a person is eligible for a program based on the following rules:
// If the person is over 18 and employed, they are eligible.
// If the person is over 18 but unemployed, they are conditionally eligible.
// If the person is 18 or younger, they are not eligible.
// Return an appropriate string message for each scenario.

function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return"They are eligible"
  }
   else if (age > 18 && !isEmployed) {
    return "They are conditionallt eligible"
  }
  else {
     return "They are  not eligible"
  }
}

console.log(checkEligibility(19, true));
console.log(checkEligibility(19, false));
console.log(checkEligibility(16, true));



