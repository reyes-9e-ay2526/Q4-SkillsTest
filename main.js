// Variables
var validUsername = "Cedric_Diggory";
var validPassword = "ILoveHogwarts";

// Login function – uses if-else and switch to validate credentials
function handleLogin() {
    var user = document.getElementById("username").value.trim();
    var pass = document.getElementById("password").value;
    var status;

    if (user === validUsername && pass === validPassword) {
        status = "success";
    } else if (user === "" || pass === "") {
        status = "empty";
    } else {
        status = "fail";
    }

    // Switch evaluates the login status to decide what to display
    switch (status) {
        case "success":
            showMessage("success", "✅ Login successful! Redirecting...");
            setTimeout(function() { window.location.href = "notebook.html"; }, 1200);
            break;
        case "empty":
            showMessage("error", "⚠️ Please fill in all fields.");
            break;
        default:
            showMessage("error", "❌ Incorrect username or password.");
            break;
    }
}

// Shows a message below the form
function showMessage(type, text) {
    var msg = document.getElementById("loginMessage");
    if (!msg) return;
    msg.innerHTML = text;
    msg.className = "alert alert-" + (type === "success" ? "success" : "danger") + " py-2 small";
    msg.style.display = "block";
}

// Clears the form
function clearForm() {
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    var msg = document.getElementById("loginMessage");
    if (msg) msg.style.display = "none";
}
