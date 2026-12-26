function generateCard() {

    let name = document.getElementById("fullName").value;
    let school = document.getElementById("schoolName").value;
    let course = document.getElementById("course").value;

    if (name === "" || school === "" || course === "") {
        alert("Please fill in all the details!");
        return;
    }

    document.getElementById("cardName").textContent = name;

    document.getElementById("cardSchool").textContent =
        "School: " + school;

    document.getElementById("cardCourse").textContent =
        "Course: " + course;

    document.getElementById("cardNumber").textContent =
        "Card No: SC-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("studentCard").style.display = "block";
}