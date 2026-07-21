function checkResult(studentId, studentName, marks) {
    if (marks >= 40) {
        return studentName + " (ID: " + studentId + ") : Pass";
    } else {
        return studentName + " (ID: " + studentId + ") : Fail";
    }
}
let result = checkResult(101, "Tanushree R", 85);
console.log(result);