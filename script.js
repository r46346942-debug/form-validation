const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const successMessage = document.getElementById("successMessage");

const togglePassword = document.getElementById("togglePassword");

// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        togglePassword.classList.replace("fa-eye","fa-eye-slash");
    }
    else{
        passwordInput.type = "password";
        togglePassword.classList.replace("fa-eye-slash","fa-eye");
    }

});

// Validation Function
function validateForm(){

    document.querySelectorAll(".error").forEach(error=>{
        error.innerText="";
    });

    let isValid = true;

    if(nameInput.value.trim()===""){
        document.getElementById("nameError").innerText="Name is required";
        isValid = false;
    }

    if(emailInput.value.trim()===""){
        document.getElementById("emailError").innerText="Email is required";
        isValid = false;
    }
    else if(!emailInput.value.includes("@")){
        document.getElementById("emailError").innerText="Invalid Email";
        isValid = false;
    }

    if(passwordInput.value.length < 6){
        document.getElementById("passwordError").innerText =
        "Password must be at least 6 characters";
        isValid = false;
    }

    if(confirmPasswordInput.value !== passwordInput.value){
        document.getElementById("confirmError").innerText =
        "Passwords do not match";
        isValid = false;
    }

    return isValid;
}

// Submit Event
form.addEventListener("submit", function(e){

    e.preventDefault();

    try{

        if(validateForm()){
            successMessage.innerText =
            "Registration Successful ✅";

            form.reset();

            togglePassword.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );
        }

    }
    catch(error){
        alert("Error : " + error.message);
    }

});