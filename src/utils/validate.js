const validator = require("validator");

const validate = (data) => {
  // Required fields according to your schema
  const mandatoryField = ["firstName", "lastName", "dob", "email", "password"];

  const allFieldsPresent = mandatoryField.every((field) =>
    Object.keys(data).includes(field)
  );

  if (!allFieldsPresent)
    throw new Error("Some Field Missing");

  // Validate email
  if (!validator.isEmail(data.email))
    throw new Error("Invalid Email");

  // Validate strong password
  if (!validator.isStrongPassword(data.password))
    throw new Error("Weak Password");
};

module.exports = validate;
