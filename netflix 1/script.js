function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("homePage").style.display = "block";
    } else {
        alert("Invalid Username or Password");
    }
}

function logout() {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}