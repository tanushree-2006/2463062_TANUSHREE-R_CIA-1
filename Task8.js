let students = [
    { id: 101, name: "Tanushree", marks: 35 },
    { id: 102, name: "Krish", marks: 90 },
    { id: 103, name: "Vinay", marks: 95 },
    { id: 104, name: "Murugan", marks: 93 }
];
students.push({ id: 105, name: "Hanuman", marks: 99 });
let topStudent = students[0];
for (let i = 1; i < students.length; i++) {
    if (students[i].marks > topStudent.marks) {
        topStudent = students[i];
    }
}
console.log("Student with the Highest Marks:");
console.log("ID:", topStudent.id);
console.log("Name:", topStudent.name);
console.log("Marks:", topStudent.marks);