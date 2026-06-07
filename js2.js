
let marks = 75;

let result = marks >= 35 ? "Pass" : "Fail";

let grade =
  marks >= 90 ? "Grade A" :
  marks >= 75 ? "Grade B" :
  marks >= 60 ? "Grade C" :"No Grade";

console.log("Marks:", marks);
console.log("Result:", result);
console.log("Grade:", grade);


let salary = 25000;
let bonus = salary * 10 / 100;
let finalSalary = salary;
finalSalary += bonus;

console.log("Original Salary :", salary);
console.log("Bonus :", bonus);
console.log("Final Salary :", finalSalary);




let email = "prasad@gmail.com";
let password = "123456";

let userEmail =  "prasad@gmail.com";
let userPassword = "123456";
    
(userEmail === email && userPassword === password) ?
    console.log("Login Successful") :
    console.log("Login Failed");



let price = 2000;
let discount = price > 1000 ? price * 0.20 : 0;
let finalAmount = price - discount;

console.log("Original Price :", price);
console.log("Discount :", discount);
console.log("Final Amount :", finalAmount);


let products = ["Laptop", "Mobile", "Mouse", "Keyboard"];

console.log("First Product :", products[0]);

console.log("Last Product :", products[products.length - 1]);

console.log("Total Products :", products.length);


let employee = {
    name: "prasad",
    department: "Development",
    salary: 35000
};

console.log("Employee Details :", employee);
console.log("Employee Name :", employee.name);
console.log("Salary :", employee.salary);



let shirt = 500;
let pant = 1000;
let shoe = 1500;

let totalBill = shirt + pant + shoe;
let discount1 = totalBill * 10 / 100;
let finalAmount1 = totalBill - discount1;

console.log("Total Bill :", totalBill);
console.log("Discount :", discount1);
console.log("Final Amount :", finalAmount1);


let age = 19;
let result1 = age >= 18 ? "Eligible for Voting" : "Not Eligible";
console.log(result1);




let a = 10;

console.log("Initial Value :", a);

console.log("a++ :", a++);
console.log("After a++ :", a);

console.log("++a :", ++a);
console.log("After ++a :", a);

console.log("a-- :", a--);
console.log("After a-- :", a);

console.log("--a :", --a);
console.log("After --a :", a);



let isPresent = true;
let completedTask = true;
let result2 = (isPresent && completedTask) ? "Eligible for Salary" : "Not Eligible";
console.log(result2);



let employees = {
    id: 108,
    name: "nani",
    department: "Development",
    salary: 35000,
    experience: 2
};

console.log("Employee ID :", employees.id);
console.log("Employee Name :", employees.name);
console.log("Department :", employees.department);
console.log("Salary :", employees.salary);
console.log("Experience :", employees.experience, "Years");

let Extra_Source = employees.salary * 10 / 100;
let Total_Salary = employees.salary + Extra_Source;
console.log("Extra Source :", Extra_Source);
console.log("Final Salary :", Total_Salary);

let performance = employees.experience >= 2 ? "Good" : "Average";
console.log("Performance Status :", performance);