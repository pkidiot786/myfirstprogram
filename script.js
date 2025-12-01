function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if (user === "" || pass === "") {
        errorMsg.textContent = "Please fill all fields!";
        return;
    }

    // For demo purpose
    if (user === "admin" && pass === "1234") {
        alert("Login Successful!");
        errorMsg.textContent = "";
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
}
