"use strict"
// what is js: js is a  programming language.
// it is used to give instructions to the computer.
// input(code) => computer => output
// we can write code inside the consol and our progrmam run there.
console.log("Hello javascript");
// console.log() is used to print message to the console.

// code editor: visual studio code
// it is a free open-source code editor by microsoft.
// semicolon is used to terminate the single statement.
// .js is a extension of js means this file contain the code of javascript.
// in html file we can add js file after the body tag.

// variables: variables are container for data in js.
// Rules to define variables name:
// 1. variables names are case sensitive means "a" and "A" both are different.
// 2. only letter, underscore, digits and dollar are allowed. even space is not allowed.
// 3. only a letter, dollar and underscore should be first letter.
// 4. reserve words can not be use as a variable name.
let name = "Hello";
console.log(name); // return Name is not defined
// use camelcase while declared variable name.

{
// chapter:1  let const and var
/*  var : it can be redeclared and can be updated, it is global scope variable.
or in other words we can access anywhere in the program.
means it is older way to define variable name so we have to avoid this way to declare variable name. */
var fullName = "javascript";
fullName = "java";
console.log(fullName);

// let: this is introduced in ES6 and it is block scope varable.
// can not declared but can be updated.
let name = "javascript";
name = "Hello js";
console.log(name);

/* const: it is also introdued in ES6 and this is can not be redeclared and updated.
it is also a block scoped variable. */
const pi = 22.7;
// pi = 23.5; when you try to update the value of varibale it return error assignment to constant variable.
console.log(pi);

// const price; when you do not intialize value in const variable , it return error missing intializer in const declaration.
// console.log(price);
}

{
// chapter:2 Data-types:
// primitive: number, null, bigIngt, boolean, string, symbol, undefined
// non-primitive: object and array
let age = 23;
console.log(typeof age); // return number
let name = "Ram";
console.log(typeof name); // return string
let price = null;
console.log(typeof price); // return object, data type of null is object.
let fullName;
console.log(typeof fullName); //undefined
let isFollow = true;
console.log(typeof isFollow); // return boolean
let x = BigInt("123");
console.log(x);
console.log(typeof x); // return bigint

}

{
// object: collection of key-value pairs.
const student = {
name: "Ram",
address: "indore",
age: 20,
grade: "A"
}
console.log(student);
console.log(typeof student);
console.log(student.name); // return Ram this way is called DOT notation
console.log(student["age"]); // return 20 this way is called Bracket notation

// update value in object
student.age = 30;
console.log(student);
// delete a value in object
delete student.grade;
console.log(student);
console.log(typeof student.age); // return number
}

{
// commment: part of code which is not executed.
// used to developer to understand code.
// this is single line comment
/* this is multi line comment */
}

{
// chapter: 3 operators: operators are used to some operations on data.
let a = 10;
let b = 5;
// Arithmetic operators:
// Here a and b both are operands and +, -, *, /, & are operators.
console.log("Addition of a and b is", a + b);
console.log("subtraction of a and b is", a - b);
console.log("Multiplicaton of a and b is", a * b);
console.log("Devidationn of a and b is", a / b);
console.log("Modulas of a and b is", a % b); // return 0 , mudulas operator returns remainder
console.log("Exponent of a and b is", a ** b); // 10^5,  return 100000, 10*10*10*10*10

}
{
// In javascript, two unary operators are there which are increment and decrement.
// Unary operator means the operator which needs only single operand.
let a = 5;
a++; // a = a+1 which is 6
console.log(a); // return 6
let b = 4;
b--; // a = a-1 which is 3
console.log(b);
}
{
// pre-increment and post-increment
let a = 5;
console.log(a++); // return 5 , value baad me change hogi.
console.log(a); // return 6, here got value with increase.
console.log(++a); // return 7, value pahle hi change ho jaegi 
console.log(a); // return 7, value got with incresed value
// pre-decrement and post-decrement
let b = 10;
console.log(b--); // return 10 , value baad me change hogi.
console.log(b); // return 9, here got value with decrease.
console.log(--b); // return 8, value pahle hi change ho jaegi 
console.log(a); // return 8, value got with decresed value
}
{
// Assignement operator: used to assign value to a variable.
// =, +=, -+, *=, /=
let a = 4;
a += 5; // a = a+5 which is 9
console.log(a);
// Remember: Like this all assignment operators will work.

}
{
// comparison operator: used to compare two values.
// comparison operator returns boolean value as result.
// ==, ===, !=, !==, >,>=, <, <=
let a = 5;
let b = 4;
let c = "5";
console.log(a == b); // return false as we can see both values having different values.
console.log(a != b); // return true
console.log(a == b); // return true as both values are same.
console.log(a === b); // this operator return false coz it checks both values and data-type.
}

{
// Logical operator: these operator also returns boolean value either true or false.
// Logical AND: (&&): return true if and only if both the conditions are true.
// T && T: T
// T && F: F
// F && T: F
// F && F: F
let a = 5;
let b = 4;
console.log(a > b && b > 3); // return true
// Logical OR: (||): return true if one of the condition is true in among condition.
// T && T: T
// T && F: T
// F && T: T
// F && F: F
console.log(a > b || b > a); // return true as we can see one condition is true in among expression.
// Logical NOT: (!): it return true to false and false to true.
console.log(!(a > b)); // return false as we can see condition is true.
}

{
// chapter: 4 conditional statement: to implement some condition in the code.
let age = 25;
if (age >= 18) {
console.log("Eligible for voting");
}

let marks = 54;
if (marks >= 60) {
console.log("you are passed");
}
}
{
// program to check either odd or even
let num = 23;
if (num % 2 === 0) {
console.log("number is even");
} else {
console.log("number is odd");
}
}

{
// else if conditional statement
// this conditional statement is used to check multiple condition.
let marks = 65;

if (marks >= 75) {
console.log("Grade is A");
} else if (marks >= 50) {
console.log("Grade is B");
} else if (marks >= 33) {
console.log("Grade is C");
} else {
console.log("Grade is D");
}

}
{
// Ternary operator: used three operands to check condition. It is also called compact if-else statement.
// condition ? true output : false output
let age = 16;
let res = age > 18 ? "can vote" : "can not vote";
console.log(res);
}
{
// Take a input from promt and check whether it is a multiple of 5 or not.
// let number = prompt("Enter a num");
// if (number % 5 === 0) {
//     console.log("multiple of 5");
// } else {
//     console.log("not a multiple of 5");
// }
}
{
// check grade system according to student marks
let marks = 60;
let grade;
if (marks >= 90 && marks <= 100) {
grade = "A";
} else if (marks >= 70 && marks <= 89) {
grade = "B";
} else if (marks >= 50 && marks <= 69) {
grade = "C";
} else {
grade = "D";
}
console.log("The grade is", grade);
}

{
// chapter: 5 Loops in javascript:
// Loops are used to execute a piece of code again and again.
// for (intilization; stopping - condition; increment - decrement) {
//     // code to be executed
// }

for (let count = 1; count <= 5; count++) {
console.log("count is", count);
}

}
{
// print no from 1 to 5 using for loop
for (let i = 1; i <= 5; i++) {
console.log(i);
// how it works:
// step: 1 let i=1; condition(1<=5) =T; go to the loop and print => After print > increase +1
// step: 2 i=2; condition(2<=5) =T; go to the loop and print => After print > increase +1
// step: 2 let i=3; condition(3<=5) =T; go to the loop and print => After print > increase +1
// step: 4 let i=4; condition(4<=5) =T; go to the loop and print => After print > increase +1
// step: 5 let i=5; condition(5<=5) =T; go to the loop and print => After print > increase +1
// Step 5: as i =6 is not satisfied the condition.
}
}
{
// calculate sum of 1 to 5
let sum = 0;
for (let i = 1; i <= 5; i++) {
sum = sum + i;
}
console.log("sum of first five numbers are", sum);
}
{
// while loop:
let i = 1;
while (i <= 5) {
console.log(i);
i++;
}
}
{
// for-of loop
let str = "Welcome";
for (let i of str) {
console.log(i);
}
}
{
// for-in loop: to get keys in object
const student = {
name: "Ram",
age: 20,
place: "Indore"
}
for (let key in student) {
console.log(key);
}
}
{
// print even number between 1 to 10
for (let i = 1; i <= 10; i++) {
if (i % 2 === 0) {
console.log("Even numbers are", i);
}
}
}
{
// chapter: 6 Strings: sequence of character used to represent text.
// in string index will start from 0.
let str = "Hello Java";
console.log(str); // return Hello Java
// properties in string
// length property returns the length of a string.
console.log(str.length); // returns 10
// to get index in a string
console.log(str[6]); // return J
}
{
// Template Literals: to have embedded expression in string. It is also called string interpolation.
const obj = {
item: "pen",
price: 100
}
let result = `The item is ${obj.item} and cost is ${obj.price}`;
console.log(result);
// Escape character:
console.log("Welcome \n Javascript"); // \n is used to move next line.
}
{
// String methods in javascript:
// IMP: in javascript strings are immutable that means any method in js does not change the origional string.
let str = "Hello Java";
// 1. toUppercase(): used to upper case letter.
console.log(str.toUpperCase()); // returns HELLO JAVA
console.log(str); // return Hello Java, it will not change.
// 2. toLowercase(): used to lower case letter.
console.log(str.toLowerCase()); // hello java
// 3. trim(): used to remove spaces in string.
let str1 = "  Hello Java   ";
console.log(str1.trim());
// 4. slice method: return part of the string, ending value will be non inclusive.
console.log(str.slice(0, 4)); // return Hell
// 5. concat(): used to join two string.
console.log(str.concat(str1));
// replace method: used to search any value and replace of it.
console.log(str.replace("Hello", "Hii")); // return Hii Java
// IMP: replace() method change only first search value.
// replaceAll() method change all search values.
// charAt(): return character at specific index.
console.log(str.charAt(4)); // return o as we can see it is charcter at 4th index.
console.log(str.startsWith("Java")); // return false as we can see string starts with Hello
console.log(str.endsWith("Java")); // return true as we can see string ends with Java
}

{
// chapter:6 Arrays: collection if items and mostly used the similar items.
// or in other words we can say we can multiple values in a single variable.
// array is mutable in javascript.
// REM: typeof array is "object";
const arr = [1, 2, 3, 4, 5];
console.log(arr);
console.log(arr.length); // return array length which is 5 and index should be starts with 0.

const nums = [10, 20, 30];
// we can change the value at specific index
nums[1] = 15;
console.log(nums);
// {
//     "0": 10,
//     "1": 20,
//     "2": 30

// }
// arrays it treating like object or key-value pairs so type of array is an object.
}
{
// Looping in array
// prints all elements in array
const cars = ["alto", "swift", "baleno", "neno", "nexon"];
for (let i = 0; i <= cars.length; i++) {
console.log(cars[i]);
}
// other way using for-of loop
for (let elem of cars) {
console.log(elem.toUpperCase()); // return array values name in uppercase 
}
}
{
// program for sum of elements in an array ang get an average of marks
const arr = [1, 2, 3, 4, 5];
let sum = 0;
for (let elem of arr) {
sum += elem;
}
let avg = sum / arr.length;
console.log(avg);
}
{
// for a given array, we need to store elements after applying 10%off on each elements.
const price = [100, 150, 200, 250, 300, 350];
for (let elem of price) {
let offer = elem / 10;
let result = elem - offer;
console.log(result);
}
}

{
// Array methods:
// IMP: when we update delete or remove something in array that array will be non-mutable.
// All array methods name will starts with small letter.
// 1. push method: add the element in the last of an array.
const arr = [1, 2, 3, 4, 5];
const arr1 = [6, 7];
let res = arr.push(6);
console.log(res); // return the element the pushed
console.log(arr); // return array with new length

// 2. pop method: delete an item from end of an array.
let popElem = arr.pop();
console.log(popElem); // return 6 which is deleted element
console.log(arr); // return array with new length

// 3. toString(): used to convert array into string.
console.log(arr.toString()); // 1,2,3,4,5 there is comma means elements are in string

// 4. concat(): used to join arrays.
console.log(arr.concat(arr1)); // return [1, 2, 3, 4, 5,6,7];

// 5. unshift(): add an element in the start of an array
let addElem = arr.unshift(0);
console.log(addElem); // return new length of an array which is 6
console.log(arr); // return new array [0, 1, 2, 3, 4, 5]

// 6. shift(): delete an item from starts of an array
let delElem = arr.shift();
console.log(delElem); // return deleted element which is 0
console.log(arr); // return new array [1, 2, 3, 4, 5]

// 7. slice(): return a piece of an array and ending index will be non inclusive
let piece = arr.slice(1, 4);
console.log(piece); // return piece of array [2,3,4]
console.log(arr);

// 8. splice method: takes 3 argument(from which index we want to delete element, 
// how many delete items, and third one if we want to replace to elements there).
// works like: (add,remove, replace)
// REM: if we pass single parameter then it will delete all element from specified index.
let special = arr.splice(1, 2, 10, 20);
console.log(special); // return [2,3]
console.log(arr);
}

{
// chapter:7 functions
// block of code that performs a specific task, can be invoked whenever it needed.
// we can also say that function is used to minimize the redundancy.
function myFunction() { // this is function defination and we can pass pass parameters inside parenthesis called function parameters.
console.log("Welcome to javascript");
}
myFunction(); // this is function call and we call function arguments which parameters passed.
// function to add two numbers
function sum(a, b) {
let s = a + b;
return s;
// IMP: after using return statement we can not get anything or return terminate the code execution.
}
let val = sum(3, 4); // function invoke
console.log(val);
}

{
// Arrow function: compact way of writing function.
// it is introduced on ES6 and it is shorter version to writing function.
const sum = (a, b) => a + b;
console.log(sum(10, 5));
}

// practise: make a function and count the vowels in given string
{
function countVowel(str) {
let count = 0;
for (let char of str) {
if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
count++;
}
}
console.log(count);
}
countVowel("apna");
}

{
// forEach loop:
// syntax: arr.forEach(callback function)
// callback is a function passed as an argument to another function.
const arr = [1, 2, 3, 4, 5];
arr.forEach(function printValue(val) {
console.log(val);
// forEach loop har index k liye execute hoga or traverse krega.
// REM: callback function used 3 parameters(index, value, array itself).
//  how does it work: callback function arr array k har index ko traverse krega or har index 
// k liye execute hoga or val me return krega.
});
}
{
// practise for forEach: return every city name in uppercase.
const cities = ["indore", "pune", "delhi", "mumbai"];
cities.forEach(function cityNames(index) {
console.log(index.toUpperCase());
});
}

{
// Higher order function: forEach function is an example of higher order function.
// or hOC function that takes another function as a parameter or return another function.
}
{
// practise: using forEach loop we need to find the squares of an element in given array.
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(function squares(index) {
console.log("square of a number is", index * index);
})
}

{
// some more array methods:
// 1. map method(): map is also similar to forEach, it workes for each element of an array and 
// return a new array.
const nums = [1, 2, 3, 4, 5];
let result = nums.map((index) => {
return index * 2;
});
console.log(result);
}
{
// filter method(): it works to each element of an array and filter out the element based on some condition.
const arr = [1, 2, 3, 4, 5, 10];
let result = arr.filter((index) => {
if (index % 2 === 0) {
return index;
}
});
console.log(result);
}
{
// Reduce method: when we want single value as an output then we will use reduce method.
// perform some operations, reduce the array to a single value.
const arr = [1, , 2, 3, 4, 5];
let result = arr.reduce((acc, curr) => curr + acc, 0);
console.log(result);
}
{
// find the largest element in given array.
const arr = [10, 50, 3, 40];
let result = arr.reduce((prev, curr) => prev > curr ? prev : curr);
console.log(result);
// also find the smallest element in array
let minNum = arr.reduce((prev, curr) => prev < curr ? prev : curr);
console.log(minNum);
}

{
// DOM: Document object modal
// when our page is loaded, the browser creates a dom of the page.
// Dom manipulation: how to select or access an element.
let header = document.getElementById("myId"); // access an element from id
console.dir(header);
let heading = document.getElementsByClassName("myclass"); // access an element from class name
console.dir(heading);
let para = document.getElementsByTagName("p"); // access an element from specific tag
console.dir(para);
// Query selector
let res = document.querySelector("p"); // return first element
console.dir(res);
// query selecot all
let result = document.querySelectorAll("p");
console.dir(result);
}
{
// Dom Properties:
// tagName: return tag for element nodes
// innerText: return the text content of the element and all it's children
let restext = document.querySelector("p").innerText;
console.log(restext);
let res1 = document.querySelector("p").innerHTML;
console.log(res1);
}
{
// Dom Attributes:
let elem1 = document.querySelector("div");
// div.style returns all styles in div.
elem1.style.backgroundColor = "aqua";
elem1.style.fontSize = "20px";
}

{
// Events: The change in the state of an object is known as an events.
// inline event handle: onClick(), ondblClick(), onmouseover()

}
{
// chapter: 10 classes and object
const student = {
name: "Ram", // properties of object
age: 31,
place: "Indore",
marks: 90,
printMarks() {       // behaviour or methods of object
console.log("marks", this.marks); // student.marks
}
};
const newEmployee = {
salary: 50000,
};

// IMP: prototype in js: when we create object in js , object have special property called prototype.
// we can set __proto__
newEmployee.__proto__ = student;
console.log(newEmployee);
}
{
// classes: class is program code template for creating objects.
class myClass {
constructor() { }
function() { }
}

// practise que:
class ToyotoCar {
start() {
console.log("start the car");
}
stop() {
console.log("stop the car");
}
}
let fortuner = new ToyotoCar(); // constructor invoke
console.log(fortuner.stop());

// constructor: it is a special method and it is reserve keyword.
// automatically invoked by new.
}
{
// inheritance: passing down properties and methods from parent class to child class.
class parent {

}
class child extends parent {

}
}
{
//  eg: inheritance
class parent {
hello() {
console.log("hello");
}
}
class child extends parent { }
let obj = new child(); // constructor invoked
console.log(obj.hello());

}
{
// super keyword: used to constructor of parent class to access parent's properties and methods.
// super(args);
// super.parentMethod(args);
}

{
//  practice question:
let data = "secret information";
class user {
constructor(name, email) {
this.name = name;
this.email = email;
}
viewData() {
console.log(data);
}
}
let student1 = new user("Ram", "abc@gmail.com");
let student2 = new user("Shyam", "xyz@gmail.com");
console.log(student1.email);
console.log(student2.viewData());
}
{
// Error handling: to handle errors in javascript we use try and catch
try {
console.log("error code");
} catch (err) {
//    catch block is used to handle the errors.
}

}
{
let a = 5;
let b = 10;
console.log(a);
console.log(a);
try {
console.log(a + c);
} catch (err) {
console.log(err); // here we get error c is not defined and below whole code will execute.
}
console.log(a + b);
console.log(a - b);
}
{
// chapter: 12
// synchronous in javascript: it means code runs in a particular sequence of instructions given in the program.
// given code is example of synchrous programming-
console.log("first");
console.log("second");
console.log("third");
}
{
// practice: how asynchrous works -
console.log("one");
console.log("two");
function hello() {
console.log("print hello");
}
setTimeout(hello, 3000); // timeout 3000 ms = 3s
// how does it work: 3 sec k baad hello function ko execute krega.
console.log("third");
console.log("four");
// Explanation: third and fourth statement do not wait to execute setTimeout() function,
//  it is called asynchrous programming.
}
{
// callbacks: a callback is a function passed as an argument to another function.
function sum(a, b) {
console.log(a + b);
}
function calculator(a, b, sumcallback) {
sumcallback(a, b);
}
console.log(calculator(1, 2, sum));
}
{
// callback hell: callback inside callback
}
{
// promises: it is an object in js, it is solution of callback hell.
let promise = new Promise((resolve, result) => {
console.log("I am a promise");
// promise(); // return pending state
// resolve("success");
// console.log(promise); // return fullfilled
});
// promises has 3 states: pending, fullfilled(resolved), rejected

}