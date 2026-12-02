function RegisterValidation (values){
    let errors = {};

    if(values.email === ""){
        errors.email = "Email field should not be empty!";
    }
    else{
        errors.email = "";
    }

    if(values.name === ""){
        errors.name = "Username field should not be empty!";
    }
    else{
        errors.name = "";
    }

    if(values.password === ""){
        errors.password = "Password field should not be empty!";
    }
    else{
        errors.password = "";
    }

    if(values.role === ""){
        errors.role = "Please select your role";
    }
    else{
        errors.role = "";
    }

    return errors;
}

export default RegisterValidation