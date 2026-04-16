const studentForm = document.getElementById('student-form');
const studentList = document.getElementById('student-list');

// Initialize data from LocalStorage or empty array
let students = JSON.parse(localStorage.getItem('students')) || [];

// Function to display students
function displayStudents() {
    studentList.innerHTML = '';
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.Grades}</td>
            <td>${student.remarks}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
        `;
        studentList.appendChild(row);
    });
}

// Function to add student
studentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newStudent = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        course: document.getElementById('course').value,
        Grades: document.getElementById('Grades').value,
        remarks: document.getElementById('remarks').value
    };

    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    
    studentForm.reset();
    displayStudents();
});

// Function to delete student
function deleteStudent(index) {
    if(confirm('Are you sure you want to delete this record?')) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        displayStudents();
    }
}

// Initial Call
displayStudents();