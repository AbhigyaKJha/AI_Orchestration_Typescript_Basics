/*
  Object Data Type in TypeScript:
  1. Key: value pair
  2. Key represents the property name 
  3. Value represents the property value.
  4. Key can be of type string or number.
  5. Value can be of any data type.

*/

let employee={
    "id":101,
    "name":"Abhigya",
    "salary":10000,
    "isPermanent":true


};

console.log(employee);
console.log("Employee ID: "+employee.id);
console.log("Employee Name: "+employee.name);
console.log("Employee Salary: "+employee.salary);
console.log("Employee is Permanent: "+employee.isPermanent);

const employees:{
    "id":number,
    "name":string,
    "salary":number,
    "isPermanent":boolean,
    "techstack":string[],
    "addess":{
        "city":string,
        "state":string,
        "country":string
    }
}={
    id:102,
    name:"Abhigya Jha",
    salary:20000,
    isPermanent:false,
    "techstack":["Java","Python","C++"],
    "addess":{
        "city":"Bangalore",
        "state":"Karnataka",
        "country":"India"
    }
};
console.log(employees);
console.log("Employee ID: "+employees.id);
console.log("Employee Name: "+employees.name);
console.log("Employee Salary: "+employees.salary);
console.log("Employee is Permanent: "+employees.isPermanent);
console.log("Employee Tech Stack: "+employees.techstack);
console.log("Employee Address: "+employees.addess.city+", "+employees.addess.state+", "+employees.addess.country);
employees.addess.city="Mumbai";
console.log("Employee Address: "+employees.addess.city+", "+employees.addess.state+", "+employees.addess.country);
employees.techstack.push("JavaScript");
console.log("Employee Tech Stack: "+employees.techstack);

let Student={
    "id":103,
    "name":"Alice",
    "age":20,
    "grade":"A"
};
console.log(Student);
Student={
    "id":104,
    "name":"Abhigya",
    "age":38,
    "grade":"A+"
}
console.log("**********************");
Student.name="Amit";
console.log(Student);


