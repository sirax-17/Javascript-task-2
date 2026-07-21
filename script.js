// Task 1 - Employee Profile

let empName = "Siranjith";
let empID = "EMP1001";
let department = "Frontend";
let salary = 25000;
let isPermanent = true;
console.log("Name :", empName);
console.log("Employee ID :", empID);
console.log("Department :", department);
console.log("Salary :", salary);
console.log("Permanent :", isPermanent);

// Task 2 - Student Details

let student = {
    name: "Siranjith",
    age: 22,
    course: "IT",
    college: "Sathyabama Institute of Science and Technology",
    passed: true
};

console.log("Student Name :", student.name);
console.log("Age :", student.age);
console.log("Course :", student.course);
console.log("College :", student.college);
console.log("Passed :", student.passed);


// Task 3 - Shopping Cart

let cart = ["Milk", "Rice", "Oil", "Sugar", "Soap"];

console.log(cart[0]);
console.log(cart[2]);
console.log(cart[cart.length - 1]);
console.log(cart.length);

// Task 4 - Company Employee Database

let employee = {
    name: "Siranjith",
    designation: "Frontend Developer",
    salary: 30000,
    skills: ["HTML", "CSS", "JavaScript"]
};
console.log("Employee Name :", employee.name);
console.log("Designation :", employee.designation);
console.log("Second Skill :", employee.skills[1]);

// Task 5 - Salary Calculation

let basicSalary = 25000;
let bonus = 5000;
let totalSalary = basicSalary + bonus;
console.log("Total Salary :", totalSalary);

// Task 6 - GST Calculator

let productPrice = 4500;
let gst = 18;
let gstAmount = productPrice * gst / 100;
let finalAmount = productPrice + gstAmount;
console.log("GST Amount :", gstAmount);
console.log("Final Amount :", finalAmount);

// Task 7 - Even or Odd

let number = 25;
console.log(number % 2 == 0 ? "Even Number" : "Odd Number");

// Task 8 - Login System

let username = "admin";
let password = "12345";
console.log(
    username == "admin" && password == "12345"
        ? "Login Success"
        : "Invalid Credentials"
);

// Task 9 - Voting Eligibility

let age = 22;
console.log(age >= 18 ? "Eligible for Vote" : "Not Eligible");

// Task 10 - EMI Eligibility

let monthlySalary = 40000;
let experience = 3;
console.log(
    monthlySalary > 30000 && experience >= 2
        ? "Eligible"
        : "Not Eligible"
);

// Task 11 - Product Discount

let price = 5000;
let discount = 10;
let discountAmount = price * discount / 100;
let finalPrice = price - discountAmount;
console.log("Discount Amount :", discountAmount);
console.log("Final Price :", finalPrice);

// Task 12 - User Registration

let userName = "Siranjith";
let email = "siranjith65@gmail.com";
let phone = "9876543210";
let city = "Chennai";
console.log("----- User Details -----");
console.log("Name :", userName);
console.log("Email :", email);
console.log("Phone :", phone);
console.log("City :", city);

// Task 13 - Social Media Profile

let profile = {
    username: "_.sirax._17",
    followers: 445,
    following: 380,
    posts: 7,
    verified: true
};
console.log("Username :", profile.username);
console.log("Followers :", profile.followers);
console.log("Verified :", profile.verified);

// Task 14 - Restaurant Menu

let menu = ["Idli", "Dosa", "Poori", "Meals", "Parotta"];
console.log(menu[1]);
console.log(menu[3]);
console.log(menu[menu.length - 1]);

// Task 15 - Banking System

let accountBalance = 25000;
let withdraw = 8000;
let remainingBalance = accountBalance - withdraw;
console.log("Remaining Balance :", remainingBalance);

// Task 16 - Mobile Store

let mobilePrice = 25000;
let exchange = 5000;
let coupon = 2000;
let amountAfterExchange = mobilePrice - exchange;
let finalMobileAmount = amountAfterExchange - coupon;
console.log("Final Amount :", finalMobileAmount);

// Task 17 - Employee Promotion

let exp = 5;
let performance = true;
console.log(
    exp >= 5 && performance == true
        ? "Promotion Approved"
        : "Promotion Pending"
);

// Task 18 - Movie Ticket

let ticketPrice = 180;
let people = 5;
let totalAmount = ticketPrice * people;
console.log("Total Amount :", totalAmount);

// Task 19 - Weather App

let temperature = 38;
console.log(temperature > 35 ? "Hot Day" : "Normal Weather");

// Task 20 - Mini HR Management

let employeeData = {
    empCode: "EMP1001",
    name: "Siranjith",
    department: "Frontend",
    designation: "Associate Software Engineer",
    salary: 28000,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    permanent: true
};
console.log("Employee Code :", employeeData.empCode);
console.log("Employee Name :", employeeData.name);
console.log("Department :", employeeData.department);
console.log("Salary :", employeeData.salary);
console.log("Last Skill :", employeeData.skills[employeeData.skills.length - 1]);
console.log("Permanent Status :", employeeData.permanent);