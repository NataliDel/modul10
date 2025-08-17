import { Student } from "./Student";

console.log("Hallo");

let numberVariable = "0";
numberVariable = "0";

var stringVariable = "0";

function sum(a: number, b: number): number {
  return a + b;
}

const summe = sum(1, 2);

var student: Student = {
  name: "Peter",
  age: 18,
  email: "pater@gmail.com",
  hasFinished: false,
};

const students: Student[] = [];

function addStudent(student: Student): void {
  students.push(student);
}

addStudent(student);
