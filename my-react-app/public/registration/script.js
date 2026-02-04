let studentCount = 0;

document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let fatherName = document.getElementById("fatherName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let department = document.getElementById("department").value;
    let address = document.getElementById("address").value;
    let tenth = document.getElementById("tenth").value;
    let twelfth = document.getElementById("twelfth").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("terms").checked;

    let error = document.getElementById("error");
    let success = document.getElementById("success");

    error.innerHTML = "";
    success.innerHTML = "";

    if (
        name === "" || fatherName === "" || email === "" || phone === "" ||
        dob === "" || gender === "" || department === "" || address === "" ||
        tenth === "" || twelfth === "" || username === "" ||
        password === "" || confirmPassword === ""
    ) {
        error.innerHTML = "All fields are mandatory";
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
        error.innerHTML = "Invalid email format";
        return;
    }

    if (isNaN(tenth) || tenth < 0 || tenth > 100) {
        error.innerHTML = "10th marks must be between 0 and 100";
        return;
    }

    if (isNaN(twelfth) || twelfth < 0 || twelfth > 100) {
        error.innerHTML = "12th marks must be between 0 and 100";
        return;
    }

    if (phone.length !== 10 || isNaN(phone)) {
        error.innerHTML = "Phone number must be 10 digits";
        return;
    }

    if (password !== confirmPassword) {
        error.innerHTML = "Passwords do not match";
        return;
    }

    if (!terms) {
        error.innerHTML = "Please accept terms & conditions";
        return;
    }

    success.innerHTML = "Registration Successful 🎉";

    studentCount++;
    document.getElementById("count").innerHTML = studentCount;

    document.getElementById("registrationForm").reset();
});
