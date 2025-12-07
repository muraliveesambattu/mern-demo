// MongoDB Playground
use('demo-database');

const students = [
  {
    name: "Arun Kumar",
    age: 22,
    department: "Computer Science",
    marks: { math: 85, physics: 78, chemistry: 90 },
    isActive: true,
    tags: ["hosteler", "sports"]
  },
  {
    name: "Priya Sharma",
    age: 21,
    department: "Electronics",
    marks: { math: 92, physics: 88, chemistry: 91 },
    isActive: false,
    tags: ["day-scholar", "topper"]
  },
  {
    name: "Rohit Verma",
    age: 23,
    department: "Mechanical",
    marks: { math: 74, physics: 69, chemistry: 72 },
    isActive: true,
    tags: ["hosteler"]
  },
  {
    name: "Meera Singh",
    age: 20,
    department: "IT",
    marks: { math: 95, physics: 97, chemistry: 99 },
    isActive: true,
    tags: ["day-scholar", "scholarship"]
  },
  {
    name: "Sanjay Patel",
    age: 22,
    department: "Civil",
    marks: { math: 65, physics: 70, chemistry: 68 },
    isActive: false,
    tags: ["sports"]
  }
];

db.getCollection('students').insertMany(students);
