//Create an array of students
const students = ['john', 'timmy', 'allen', 'bailey', 'mike'];

//Create function for finding student
function findStudent(allStudents, studentName) {
    for (let i = 0; i < allStudents.length; i++) {
        if (allStudents[i] === studentName) {
            console.log(`Found ${studentName}`)
        }
    }
}

findStudent(students, 'john');