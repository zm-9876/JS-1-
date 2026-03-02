// Chapter 6 

// Q1:
var x = 5;
x += 1;
alert("succeed");

// Q2:
var x2 = 100;
x2--;
alert("OK");

// Q3:
var x = 50;
var y = x++;
console.log("Q3:", y);

// Q4:
var y2 = 50;
var z = --y2;
console.log("Q4:", z);

// Q5:
var num = 10;
var newNum = num--;
alert("Done");

// Q6:
var a = 5;
var b = a++;
alert("nikal");

// Q7:
var num1 = 7;
num1++;
alert("Q7: " + num1);

// Chapter 7

// Q1:
var calculatedNum1 = 2 + (2 * 6);
console.log("Q1:", calculatedNum1);

// Q2:
var calculatedNum2 = (2 + 2) * 6;
console.log("Q2:", calculatedNum2);

// Q3:
var calculatedNum3 = (2 + 2) * (4 + 2);
console.log("Q3:", calculatedNum3);

// Q4:
var calculatedNum4 = ((2 + 2) * 4) + 2;
console.log("Q4:", calculatedNum4);

// Q5:
var cost = (2 + 2) * (4 + 10);
console.log("Q5:", cost);

// Q6:
var units = (2 + 2 * 4) + 10;
console.log("Q6:", units);

// Q7:
var pressure = (4 / 2) + 4 - 3;
console.log("Q7:", pressure);

// Chapter 8

// Q1:
var num = "2" + "2";
console.log('Q1: "' + num + '"');

// Q2:
var message = ("Hello," + "Dolly");
alert("Q2: " + message);

// Q3:
alert("Q3: " + ("33" + 3));

// Q4:
alert("Q4: " + ("Pakistan " + "Zindabad"));

// Q5:
var result = "Number is " + 5;
console.log("Q5:", result);

// Q6:
var first = "Hello ";
var second = "World";
var third = first + second;
console.log("Q6:", third);

// Chapter 9 

// Q1:
var firstName = prompt("Enter first name");

// Q2:
var country = prompt("Country?", "China");

// Q3:
var yourName = prompt("Enter Your Name");

// Q4:
var city = prompt("Enter your city", "Karachi");

// Q5:
var msg = "Enter value";
var def = "Default";
var response = prompt(msg, def);
var final = response;

// Q6:
var answer = prompt("Enter something", "Hello");
alert("Q6: " + answer);

// Chapter 10 

// Q1:
var city = "Karachi";
if (city === "Karachi") {
    console.log("The City OF Lights");
}

// Q2:
var x = 5;
var y = 5;
if (x === y) {
    var z = prompt("Enter value of z");
}

// Q3:
var zipCode = "10010";
if (zipCode === "10010") {
    alert("Karachi");
} else {
    alert("Please write correct correctly");
}

// Q4:
var num = 1;
if (num === 1) {
    num = 2;
}
alert("Q4:" + num);

// Chapter 11

// Q1:
if (5 != 6) { }
alert("Q1:" + true);

// Q2:
var a1 = 10;
var b1 = 5;
if (a1 >= b1) { }
alert("Q2:" + a1);

// Q3:
var value = 7;
if (value != 5) {
    value = 5;
}
alert("Q3:" + value);

// Q4:
if (4 != 5) {
    alert("Congratulations");
}

// Chapter 12

// Q1:
var numA = 10;
var numB = 5;
if (numA >= numB) {
    alert("A is greater or equal");
} else {
    alert("B is greater");
}

// Q2:
var marks = prompt("Enter your marks");
var percentage = (marks / 100) * 100;

if (percentage >= 80) {
    alert("Grade A");
} else if (percentage >= 50) {
    alert("Grade C");
} else {
    alert("Fail");
}

// Q3:
var a2 = 5;
if (a2 === 10) {
    alert("a is 10");
} else {
    alert("The correct value of a is 10");
}

// Q4:
var cityName = prompt("Enter city");
if (cityName === "Karachi") {
    alert("It is Karachi");
} else if (cityName === "Lahore") {
    alert("It is Lahore");
} else {
    alert("Different city");
}

// Chapter 13
// Q1:
var a = 5, b = 5, c = 5, d = 5;
if (a === b && c === d) { 
    alert("Q1: Dono side match kar rahi hain!"); 
}

// Q2:
if (a === b || c !== d) { 
    alert("Q2: Kam az kam ek condition sahi hai!"); 
}
// Q3:
var name = "Hamza";
var age = 30;
if ((name === "Hamza" || name === "Arsalan") && age < 60) { }
alert("Q3: ho gaya bhai");

// Q4:
var num1 = 5;
var num2 = 10;
if (num1 < num2 || num1 > num2) {
    alert("Numbers are not equal");
}

// Q5:
var firstN = "Zain";
var lastN = "Ali";
var f = prompt("Enter first name");
var l = prompt("Enter last name");
if (f === firstN && l === lastN) {
    alert("Match");
}

//  Chapter 14 

// Q1:
var password = prompt("Enter password");
if (password !== "") {
    if (password.length <= 5) {
        alert("Password must be greater than 5");
    } else {
        alert("OK");
    }
}

// Q2:
var a = 1;
var c = "Max";
if (a === 1) {
    if (c === "Max") {
        alert("Done");
    }
}

// Q3:
if (a === 1 && c === "Max") {
    alert("uff ohh");
}

// Q4:
var num1 = 10;
var num2 = 10;
if (num1 === num2) {
    if (num1 <= num2) {
        alert("Both conditions are true");
    }
}

// Chapter 15

 // Q1:
var arr = [];
alert("Q1:" + arr)

// Q2:
var arr1 = ["Hello"];
alert("Q2:" + arr1)
// Q3:
var alphabet = ["h","i","j","k"];
alert(alphabet[2]);

// Q4:
var alphabet2 = ["h","i","j","k","l","m","n","o"];
alert(alphabet2.length);

// Q5:
var arr2 = ["First"];
arr2[1] = "Second";
alert(arr2[1]);

// Chapter 16 

// Q1:
var arr3 = ["One"];
arr3.push("Two");
alert("Q1: " + arr3[arr3.length - 1]);

// Q2:
var Alphabet = ["h","i","j","k"];
Alphabet.pop();
alert("Q2: " + Alphabet);

// Q3:
var Alphabet2 = ["h","i","j","k"];
Alphabet2.push(5);
alert("Q3: " + Alphabet2);

// Q3(1):
var sizes = ["S","M","XL","XXL","XXXL"];
sizes.shift();
alert("Q3(1): " + sizes);

// Q3(2):
var sizes2 = ["S","M","XL","XXL","XXXL"];
sizes2.unshift(1,2,3);
alert("Q3(2): " + sizes2); 

// Q3(3):
var arr4 = ["First"];
arr4.unshift("NewFirst");
alert("Q3(3): " + arr4[0]); 

// Q4:
var sizes3 = ["S","M","XL","XXL","XXXL"];
sizes3.splice(2,0,"L");
alert("Q4:" + sizes3); 

// Q5:
var sizes4 = ["S","M","XL","XXL","XXXL"];
var regSizes = sizes4.slice(0,3);
alert("Q5: " + regSizes); 

// Q6:
var pets = ["dog","cat","ox","duck","frog"];
pets.splice(1,3,"lion","tiger");
alert("Q6: " + pets);

// Q7:
var pets2 = ["dog","cat","ox","duck","frog"];
pets2.splice(1,2);
alert("Q7: " + pets2); 

// Q8:
var pets3 = ["dog","cat","ox","duck","frog","flea"];
var newPets = pets3.slice(3,5);
alert("Q8: " + newPets); 