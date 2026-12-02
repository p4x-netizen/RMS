function LoginValidation (values){
    let errors = {};
    if(values.email === ""){
        errors.email = "Email field should not be empty!"
    }
    else{
        errors.email = "";
    }
    if(values.password === ""){
        errors.password = "Password field should not be empty";
    }
    else{
        errors.password = "";
    }

    return errors;
}

export default LoginValidation