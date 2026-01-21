function loginAdmin() {

    // Get values from input boxes
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Fixed admin credentials (for demo)
    let adminUsername = "admin";
    let adminPassword = "mediq123";

    // Check credentials
    if (username === adminUsername && password === adminPassword) {

        // Go to verification page (next step)
        window.location.href = "admin-verify.html";

    } 
    else {
    // Show emoji error message
    document.getElementById("error-msg").innerText =
        "😵‍💫 Oops! Wrong username or password";

    // Shake the login box
    let box = document.querySelector(".login-container");
    box.classList.add("shake");

    // Remove shake class after animation
    setTimeout(() => {
        box.classList.remove("shake");
    }, 400);
}
}