/*
    PART 1:
    Loop through all numbers from 1 to 100.
    If a number is divisible by 3, log “Fizz.”
    If a number is divisible by 5, log “Buzz.”
    If a number is divisible by both 3 and 5, log “Fizz Buzz.”
    If a number is not divisible by either 3 or 5, log the number.
*/
let output = '';
for (let i = 0; i <= 100; i++) {
    //check if the current number is divisible by 3
    if (i % 3 === 0) {
        //concatanate 'Fizz' to output
        output += 'Fizz';
        //check if the current number is divisible by 5
    } else if (i % 5 === 0) {
        //concatanate 'Buzz' to output
        output += 'Buzz';
        //check if the current number is divisible by both 3 and 5
    } else if (i % 3 === 0 && i % 5 === 0) {
        //concatanate 'Fizz Buzz' to output
        output += 'Fizz Buzz';
        //if the number is not divisible by either 3 or 5
    } else {
        //concatanate the number to output
        output += i;
    }
}
//print our output for verification
console.log(output);

/*
    PART 2:
    Declare an arbitrary number, n.
    Create a loop that searches for the next 
    prime number, starting at n and incrementing from there.
    As soon as you find the prime number, log that number and exit the loop.
*/

//declare an arbitrary number n
let n = 0;

//loop to check for prime numbers starting at n
for (let i = n; i < 100; i++) {
    //call isPrime function to check if i is prime
    if (isPrime(i)) {
        //print the prime number and exit the loop
        console.log(i);
        break;
    }
}

//function to check if a number is prime
function isPrime(num) {
    if (num <= 1) return false; // numbers less than or equal to 1 are not prime
    //end the loop at the square root of num since a larger factor of the number must be a multiple of a smaller factor that has been already checked
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false; // found a divisor, not prime
    }
    return true; // no divisors found, it's prime
}

/*
    PART 3:
    Context: A CSV file, or “Comma-Separated Values” file is traditionally used to 
    store tabular data. You may be familiar with CSVs through past use of programs 
    such as Microsoft Excel or Google Sheets. While each of these programs save 
    their data in different formats to preserve style (e.g., font color or cell 
    backgrounds), at their core, they are storing CSV data.
*/

/*
    308.4.1 lab - part 2 LOOK HERE, THIS IS WHERE NEW CHANGES WILL BE MADE
*/


//Loop through the characters of a given CSV string.
let csvData = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let csvData2 = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232"

//make a table to store this data
//There will only be 4 cells per row.
//There will be no escaped characters other than “\n”.
let table = [];

//Split by rows first (using newline character, handling both \n and \r\n)
let rows = csvData.split(/\r?\n/);

//Store each "cell" of data in a variable.
for (let i = 0; i < rows.length; i++) {
    let currentRow = rows[i].split(',');
    table.push(currentRow);
}

//When you encounter the "\r\n" sequence, move to the next "row."
//Log each row of data.
for (let i = 0; i < table.length; i++) {
    console.log(table[i]);
}

//Declare a variable that stores the number of columns in each row of data within the CSV.
let numColumns = table[0].length;

//Log the number of columns.
console.log("Number of columns: " + numColumns);

//Instead of hard-coding four columns per row, expand your code to accept any number of columns. 
//This should be calculated dynamically based on the first row of data.
//I already did this above by using table[0].length to get the number of columns dynamically
//this is to verify that the table variable contains the correct data as a two-dimensional array
console.log(table);

/*
    Part 3:
*/

/*
    For each row of data in the result array produced by your code above, 
    create an object where the key of each value is the heading for that value’s column.
    Convert these keys to all lowercase letters for consistency.    
*/
//create an empty array to hold the result objects
let result = [];
//get the headers from the first row of the table
let headers = table[0];
//loop through each row of the table starting from the second row
for (let i = 1; i < table.length; i++) {
    //create an empty object to hold the row data
    let rowObject = {};
    //loop through each column in the row
    for (let j = 0; j < headers.length; j++) {
        //convert header to lowercase for key for consistency
        let key = headers[j].toLowerCase();
        //this assigns the value from the table to the corresponding key in the rowObject using a double array lookup
        rowObject[key] = table[i][j];
    }
    //push the rowObject to the result array
    result.push(rowObject);
}

//Log the array of objects to verify the result.
console.log(result);

/*
    Part 4: Using array methods, accomplish the following tasks, in order upon the result of Part 3:
*/

//Remove the last element from the sorted array.
result.pop();

// Insert the following object at index 1:
// { id: "48", name: "Barry", occupation: "Runner", age: "25" }
result.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });

//Add the following object to the end of the array:
// { id: "7", name: "Bilbo", occupation: "None", age: "111" }
result.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });

//print the output to verify the changes
console.log(result);

//Finally, use the values of each object within the array and the array’s length property to calculate the average age of the group. 
//This calculation should be accomplished using a loop.
let totalAge = 0;
//iterate through each object in the result array
for (let i = 0; i < result.length; i++) {
    //convert age to integer and add to totalAge
    totalAge += parseInt(result[i].age);
}
//calculate average age
let averageAge = totalAge / result.length;
//log the average age
console.log("Average Age: " + averageAge);

/*
    Part 5: As a final task, transform the final set of data back into CSV format.
*/
let finalCsv = '';
//add headers first
finalCsv += headers.join(',') + '\n';
//add each row of data
for (let i = 0; i < result.length; i++) {
    //create an array to hold the row values
    let row = [];
    //iterate through each header to maintain column order
    for (let j = 0; j < headers.length; j++) {
        //get the key in lowercase
        let key = headers[j].toLowerCase();
        //push the corresponding value to the row array
        row.push(result[i][key]);
    }
    //join the row array into a CSV string and add to finalCsv
    finalCsv += row.join(',') + '\n';
}
//log the final CSV string
console.log(finalCsv);

