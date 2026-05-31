let students =
JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent(){

    let name =
    document.getElementById("name").value;

    let roll =
    document.getElementById("roll").value;

    let branch =
    document.getElementById("branch").value;

    let student = {
        name,
        roll,
        branch
    };

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

function displayStudents(){

    let table =
    document.getElementById("tableBody");

    table.innerHTML = "";

    students.forEach((s,index)=>{

        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.roll}</td>
            <td>${s.branch}</td>

            <td>
                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

function deleteStudent(index){

    students.splice(index,1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

function searchStudent(){

    let roll =
    document.getElementById("search").value;

    let found =
    students.find(s => s.roll == roll);

    if(found){
        alert(
        `Name: ${found.name}
Roll: ${found.roll}
Branch: ${found.branch}`
        );
    }
    else{
        alert("Student Not Found");
    }
}

function sortStudents(){

    for(let i=0;i<students.length;i++){

        for(let j=0;
            j<students.length-i-1;
            j++){

            if(
                Number(students[j].roll)
                >
                Number(students[j+1].roll)
            ){

                let temp =
                students[j];

                students[j] =
                students[j+1];

                students[j+1] =
                temp;
            }
        }
    }

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}