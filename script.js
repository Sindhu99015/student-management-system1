let students = [];

// Photo Preview

document.getElementById("photo").addEventListener("change", function(){

const file = this.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(e){
document.getElementById("preview").src =
e.target.result;
}

reader.readAsDataURL(file);

}

});

// Add Student

function addStudent(){

const student = {

id: document.getElementById("studentId").value,
name: document.getElementById("studentName").value,
dob: document.getElementById("dob").value,
gender: document.getElementById("gender").value,
email: document.getElementById("email").value,
phone: document.getElementById("phone").value,
father: document.getElementById("fatherName").value,
mother: document.getElementById("motherName").value,

address:
document.getElementById("address1").value + " " +
document.getElementById("address2").value,

english:Number(document.getElementById("english").value),
maths:Number(document.getElementById("maths").value),
cs:Number(document.getElementById("cs").value),
science:Number(document.getElementById("science").value),
social:Number(document.getElementById("social").value),

status:"Present"

};

students.push(student);

renderTable();

clearForm();

}

// Render Table

function renderTable(){

const tbody =
document.querySelector("#studentTable tbody");

tbody.innerHTML="";

students.forEach((s,index)=>{

let total =
s.english +
s.maths +
s.cs +
s.science +
s.social;

let percentage = total / 5;

let grade;

if(percentage >= 90){
grade = "A+";
}
else if(percentage >= 80){
grade = "A";
}
else if(percentage >= 70){
grade = "B";
}
else if(percentage >= 60){
grade = "C";
}
else{
grade = "Fail";
}

tbody.innerHTML += `

<tr>

<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.dob}</td>
<td>${s.gender}</td>
<td>${s.email}</td>
<td>${s.phone}</td>
<td>${s.father}</td>
<td>${s.mother}</td>
<td>${s.address}</td>

<td>${s.english}</td>
<td>${s.maths}</td>
<td>${s.cs}</td>
<td>${s.science}</td>
<td>${s.social}</td>

<td>${total}</td>
<td>${percentage.toFixed(2)}%</td>
<td>${grade}</td>

<td>

<button
class="${s.status==="Present" ? "present" : "absent"}"
onclick="toggleStatus(${index})">

${s.status}

</button>

</td>

<td>

<button onclick="deleteStudent(${index})">
Delete
</button>

</td>

</tr>

`;

});

}

// Attendance Toggle

function toggleStatus(index){

students[index].status =
students[index].status==="Present"
? "Absent"
: "Present";

renderTable();

}

// Delete Student

function deleteStudent(index){

students.splice(index,1);

renderTable();

}

// Search Student

function searchStudent(){

let value =
document.getElementById("search")
.value
.toLowerCase();

let rows =
document.querySelectorAll("#studentTable tbody tr");

rows.forEach(row=>{

row.style.display =
row.innerText.toLowerCase().includes(value)
? ""
: "none";

});

}

// Clear Form

function clearForm(){

document.getElementById("studentId").value="";
document.getElementById("studentName").value="";
document.getElementById("dob").value="";
document.getElementById("email").value="";
document.getElementById("phone").value="";
document.getElementById("fatherName").value="";
document.getElementById("motherName").value="";
document.getElementById("address1").value="";
document.getElementById("address2").value="";

document.getElementById("english").value="";
document.getElementById("maths").value="";
document.getElementById("cs").value="";
document.getElementById("science").value="";
document.getElementById("social").value="";

document.getElementById("preview").src="";

}

// Print Report

function printTable(){

window.print();

}