function validateForm() {

    let name = document.forms["data-form"]["name"].value;

    document.forms["data-form"]["name"].value = name.trim();

    if (name.trim() === "") {
        alert("Name cannot be empty");
        return false; 
    }

    return true; 
}

