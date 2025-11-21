// email: needs to be filled in, needs to have valid email form
// country: no validation required?
// postcode: needs to be filled in, needs to conform to the chosen country's pattern
// password1: needs to be filled in
// password2: needs to be filled in, needs to be the same as password2

// one validator sub-function that checks if a field is filled in
// one sub-function that checks the input for a regEx pattern (take "email" or "postcode" as an argument)
// one sub-function that checks that pw2 === pw1
// one main function for each field that calls 1) the isFilledIn function and 2) that field's individual validator function
// submitting the form calls the main functions for all fields, leaving a field calls the main function for that field only

const submitBtn = document.querySelector("button");

const email = {
    fieldName: "E-Mail",
    inputField: document.querySelector("#email"),
    errorField: document.querySelector("#email + span.error"),
    validity: {},
};
const country = {
    fieldName: "Country",
    inputField: document.querySelector("#country"),
    errorField: document.querySelector("#country + span.error"),
    validity: {},
};
const postcode = {
    fieldName: "Postal Code",
    inputField: document.querySelector("#postcode"),
    errorField: document.querySelector("#postcode + span.error"),
    validity: {},
};
const password1 = {
    fieldName: "Password",
    inputField: document.querySelector("#password1"),
    errorField: document.querySelector("#password1 + span.error"),
    validity: {},
};
const password2 = {
    fieldName: "Repeat Password",
    inputField: document.querySelector("#password2"),
    errorField: document.querySelector("#password2 + span.error"),
    validity: {},
};

const emailConstraint = {
    pattern: new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"),
    message: "E-Mail field must have a valid e-mail address.",
};

const countryConstraints = {
    Switzerland: {
        pattern: new RegExp("^(CH-)?\\d{4}$"),
        message:
            "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    },
    Germany: {
        pattern: new RegExp("^(D-)?\\d{5}$"),
        message:
            "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    },
    Netherlands: {
        pattern: new RegExp("^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$"),
        message:
            "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    },
};

const minLength = 6;

function isNotEmpty(data) {
    let inputField = data.inputField;
    if (inputField.value === "") {
        return false;
    } else {
        return true;
    }
}

function isCorrectPattern(data, constraint) {
    let inputField = data.inputField;
    if (!constraint.test(inputField.value)) {
        return false;
    } else {
        return true;
    }
}

function isLongEnough(data) {
    let inputField = data.inputField;
    if (inputField.value.length < minLength) {
        return false;
    } else {
        return true;
    }
}

function isIdentical(data1, data2) {
    let inputField1 = data1.inputField;
    let inputField2 = data2.inputField;

    if (inputField1.value === inputField2.value) {
        return true;
    } else {
        return false;
    }
}

function hideError(data) {
    data.errorField.textContent = "";
}

function showError(data, violatedConstraint) {
    let message;
    switch (violatedConstraint) {
        case "notEmpty":
            message = `${data.fieldName} cannot be empty.`;
            break;
        case "correctPattern":
            if (data.fieldName === "E-Mail") {
                message = emailConstraint.message;
            } else if (data.fieldName === "Postal Code") {
                message = countryConstraints[country.inputField.value].message;
            }
            break;
        case "longEnough":
            message = `${data.fieldName} must be at least ${minLength} characters. Current input is ${data.inputField.value.length} characters.`;
            break;
        case "identical":
            message = "Passwords must be identical.";
            break;
    }
    data.errorField.textContent = message;
}

function validateEmail() {
    if (!isNotEmpty(email)) {
        showError(email, "notEmpty");
        return;
    }
    if (!isCorrectPattern(email, emailConstraint.pattern)) {
        showError(email, "correctPattern");
        return;
    }
    hideError(email);
}

function validatePostcode() {
    if (!isNotEmpty(postcode)) {
        showError(postcode, "notEmpty");
        return;
    }
    if (
        !isCorrectPattern(
            postcode,
            countryConstraints[country.inputField.value].pattern
        )
    ) {
        showError(postcode, "correctPattern");
        return;
    }
    hideError(postcode);
}

function validatePassword1() {
    if (!isNotEmpty(password1)) {
        showError(password1, "notEmpty");
        return;
    }
    hideError(password1);
}

function validatePassword2() {
    if (!isNotEmpty(password2)) {
        showError(password2, "notEmpty");
        return;
    }
    if (!isIdentical(password1, password2)) {
        showError(password2, "identical");
        return;
    }
    hideError(password2);
}

email.inputField.addEventListener("change", validateEmail);
country.inputField.addEventListener("change", validatePostcode);
postcode.inputField.addEventListener("change", validatePostcode);
password1.inputField.addEventListener("change", validatePassword1);
password2.inputField.addEventListener("change", validatePassword2);

submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    validateEmail();
    validatePostcode();
    validatePassword1();
    validatePassword2();
});
