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
};
const country = {
    fieldName: "Country",
    inputField: document.querySelector("#country"),
    errorField: document.querySelector("#country + span.error"),
};
const postcode = {
    fieldName: "Postal Code",
    inputField: document.querySelector("#postcode"),
    errorField: document.querySelector("#postcode + span.error"),
};
const password1 = {
    fieldName: "Password",
    inputField: document.querySelector("#password1"),
    errorField: document.querySelector("#password1 + span.error"),
};
const password2 = {
    fieldName: "Repeat Password",
    inputField: document.querySelector("#password2"),
    errorField: document.querySelector("#password2 + span.error"),
};

function checkNotEmpty(data) {
    let field = data.inputField;
    if (field.value === "") {
        field.setCustomValidity(`${data.fieldName} cannot be empty.`);
        return false;
    } else {
        field.setCustomValidity("");
        return true;
    }
}

function checkForPattern(data) {
    let field = data.inputField;
    let constraint;
    let message;

    const emailConstraint = {
        pattern: "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/.",
        message: "E-Mail field must have a valid e-mail address.",
    };
    const countryConstraints = {
        Switzerland: {
            pattern: "^(CH-)?\\d{4}$",
            message:
                "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
        },
        Germany: {
            pattern: "^(D-)?\\d{5}$",
            message:
                "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
        },
        Netherlands: {
            pattern: "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
            message:
                "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
        },
    };

    if (data.fieldName === "E-Mail") {
        constraint = new RegExp(emailConstraint.pattern);
        message = emailConstraint.message;
    } else if (data.fieldName === "Postal Code") {
        constraint = new RegExp(
            countryConstraints[country.inputField.value].pattern
        );
        message = countryConstraints[country.inputField.value].message;
    }

    if (constraint.test(field.value)) {
        field.setCustomValidity = "";
    } else {
        field.setCustomValidity = message;
    }
}

function checkLongEnough(data) {
    let field = data.inputField;
    const minValue = 6;
    if (field.value.length < minValue) {
        field.setCustomValidity(
            `${data.fieldName} must be at least ${minValue} characters. Current input has ${field.value.length}.`
        );
    } else {
        field.setCustomValidity("");
    }
}

function checkIdentical(data1, data2) {
    let field1 = data1.inputField;
    let field2 = data2.inputField;
    if (field1.value === field2.value) {
        field2.setCustomValidity = "";
    } else {
        field2.setCustomValidity = `${data2.fieldName} input does not match ${data1.fieldName} input.`;
    }
    field2.reportValidity();
}

function validateEmail() {
    let notEmpty = checkNotEmpty(email);
    if (notEmpty) {
        checkForPattern(email);
    }
}

function validatePostcode() {
    let notEmpty = checkNotEmpty(postcode);
    if (notEmpty) {
        checkForPattern(postcode);
    }
}

function validatePassword1() {
    let notEmpty = checkNotEmpty(password1);
    if (notEmpty) {
        checkLongEnough(password1);
    }
}

function validatePassword2() {
    let notEmpty = checkNotEmpty(password2);
    if (notEmpty) {
        checkIdentical(password1, password2);
    }
}

email.inputField.addEventListener("change", validateEmail);
country.inputField.addEventListener("change", validatePostcode);
postcode.inputField.addEventListener("change", validatePostcode);
password1.inputField.addEventListener("change", validatePassword1);
password2.inputField.addEventListener("change", validatePassword2);

submitBtn.addEventListener("click", () => {
    validateEmail();
    validatePostcode();
    validatePassword1();
    validatePassword2();
});
