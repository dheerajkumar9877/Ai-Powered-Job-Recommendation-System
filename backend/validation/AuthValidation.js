const {body} = require('express-validator');

const registerValidatipn = [
    body("name")
        .notEmpty()
        .withMessage("Name is required") ,

    body('email')
        .isEmail()
        .withMessage("Enter the vaild email"),

    body('password')
        .isLength({min : 6})
        .withMessage("Password must be at least 6 character") ,

    body("role")
        .isIn(["candidate", "recruiter"])
        .withMessage("Invalid role")
]

module.exports = { registerValidation };