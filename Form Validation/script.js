
const sunmitBtn = document.getElementById("submitBtn");
sunmitBtn.addEventListener("click", (event)=> {
    event.preventDefault();

    if(validateName()){
        alert("Form submitted successfully!");
    }

});

function validateName(){
    let name = document.getElementById("name").value;
    if(name.length == 0){
        nameError.innerHTML = "Name is required";
        nameError.previousElementSibling.classList.add("ri-close-fill");
        return false;
    }

    if(!name.match(/^[a-zA-Z]*\s{1}[a-zA-Z]*$/)){
        nameError.innerHTML = "Write full name";
        nameError.previousElementSibling.classList.add("ri-close-fill");
        return false;
    }
    nameError.innerHTML = "";
    nameError.previousElementSibling.classList.add("ri-check-fill");
    return true;
}


function validateEmail(){
    let email = document.getElementById("email").value;
    if(email.length == 0){
        emailError.innerHTML = "Email is required";
        emailError.previousElementSibling.classList.add("ri-close-fill");
        return false;
    }

    if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
        emailError.innerHTML = "Invalid email format";
        emailError.previousElementSibling.classList.add("ri-close-fill");
        return false;
    }
    emailError.innerHTML = "";
    emailError.previousElementSibling.classList.add("ri-check-fill");
    return true;
}
