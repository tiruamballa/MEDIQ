function verifyOTP() {

    // Get OTP entered by admin
    let enteredOTP = document.getElementById("otp").value;

    // Static OTP for demo
    let correctOTP = "4321";

    if (enteredOTP === correctOTP) {

        // OTP correct → go to admin dashboard
        window.location.href = "admin-dashboard.html";

    } else {

        // Show emoji error message
        document.getElementById("error-msg").innerText =
            "😵‍💫 Oops! Wrong OTP";

        // Shake verification box
        let box = document.querySelector(".verify-container");
        box.classList.add("shake");

        // Remove shake class after animation
        setTimeout(() => {
            box.classList.remove("shake");
        }, 400);
    }
}
