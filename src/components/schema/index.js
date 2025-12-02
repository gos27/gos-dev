import * as Yup from "yup";

const emailAddress = [
  "boladealli27@gmail.com",
  "boladealli10@gmail.com",
  "aboladegos@gmail.com",
];

const lowerCaseRegex = /(?=.*[a-z])/;
const upperCaseRegex = /(?=.*[A-Z])/;
const numericRegex = /(?=.*[0-9])/;
const symbolRegex = /(?=.*[!@#$%^&*])/;

export const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Enter a valid email").required("Email required"),
  password: Yup.string()
    .matches(/(?=.*[a-z])/, "One lowercase is require")
    .matches(/(?=.*[A-Z])/, "One uppercase is require")
    .matches(/(?=.*[0-9])/, "One number is require")
    // .matches(/(?=.*[!@#$%^&*])/, "One special character is require")
    .required("Password required"),
});

export const ContactSchema = Yup.object().shape({
  fname: Yup.string()
    .trim()
    .min(5, "Minimum of 5 characters required")
    .required("Name require"),
  email: Yup.string()
    .lowercase()
    .email("Email must be valid")
    .notOneOf(emailAddress, "Email already taken")
    .required("Email require"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(11, "Phone number must be at least 11")
    .required("Phone number require"),
  radioOptions: Yup.string().required("Radio option require"),
  message: Yup.string()
    .min(20, "Minimum of 20 characters")
    .required("Message requie"),
  designation: Yup.string().required("Designation require"),
  checkboxOption: Yup.array()
    .min(1, "Minimum of 1 must be select")
    .required("Checkbox require"),
});

export const SignUpSchema = Yup.object().shape({
  uname: Yup.string()
    .min(5, "Minimum of 5 characters")
    .max(20, "Maximum of 20 characters")
    .test("checkUsernameExist", "Username already taken", async (value) => {
      const existingUsernames = ["user123", "shade19", "bolade_alli"];
      return !existingUsernames.includes(value);
    })
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?!.*__)(?!^[\d_])(?!.*[\d_]$)[A-Za-z0-9_]{5,20}$/,
      "Username must be 5-20 characters, contain letters and numbers, cannot start/end with number or underscore, and no consecutive underscores"
    )
    .required("Username require"),
  fname: Yup.string()
    .trim()
    .min(3, "Minimum of 3 character")
    .required("Name require"),
  email: Yup.string()
    .lowercase("Email must be in lowercase")
    .email("Enter a valid Email")
    .notOneOf(emailAddress, "Email already taken")
    .required("Email require"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(11, "Phone number must be at least 11")
    .required("Phone number require"),
  dob: Yup.date()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .nullable()
    .required("Date of Birth require")
    .typeError("Date of Birth must be a valid date")
    .test("age ", "You must be at least 18 years old", function (value) {
      if (!value) return false;
      const today = new Date();
      const birthDate = new Date(value);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      return age >= 18;
    }),
  radioOptions: Yup.string().required("Select Gender"),
  checkOptions: Yup.array()
    .min(1, "Minimum of 1 option require")
    .required("Checkbox require"),
  password: Yup.string()
    .matches(lowerCaseRegex, "1 lowercase require")
    .matches(upperCaseRegex, "1 uppercase require")
    .matches(numericRegex, "1 number require")
    .matches(symbolRegex, "1 character require")
    .min(8, "Minimum of 8 characters require")
    .max(20, "Maximum of 20 characters")
    .required("Password require"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Password must match")
    .required("Confirm password require"),
  position: Yup.string()
    .min(1, "Minimum of 1 must be select")
    .required("Position require"),
});
