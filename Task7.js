let students = [
    { id: 101, name: "Tanushree", marks: 35 },
    { id: 102, name: "Krish", marks: 90 },
    { id: 103, name: "Vinay", marks: 95 },
    { id: 104, name: "Murugan", marks: 99 }
];
for (let i = 0; i < students.length; i++) {
    if (students[i].marks < 40) {
        continue;
    }
    console.log("ID:", students[i].id);
    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);
    console.log("----------------------");
}