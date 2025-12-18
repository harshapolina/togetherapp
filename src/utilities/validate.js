const validator = require("validator")

const validateSignupData = (req) => {
    const { firstName, lastName, emailID, password, age } = req.body

    if (!firstName || !lastName) {
        throw new Error("First name and last name are required")
    }

    if (!validator.isEmail(emailID)) {
        throw new Error("Email is not correct")
    }

    if (!validator.isStrongPassword(password)) {
        throw new Error("Password is not strong enough")
    }

    if (age < 18) {
        throw new Error("Age must be 18 or above")
    }
}

module.exports = validateSignupData
