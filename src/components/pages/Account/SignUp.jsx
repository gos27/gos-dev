import React, { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import SendIcon from "@mui/icons-material/Send";
import { Formik, Form } from "formik";
import { SignUpSchema } from "../../schema/index";
import FormikControl from "../../Formik/FormikControl";
import { toast } from "react-toastify";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values, actions) => {
    try {
      console.log("Submitted Data: ", values);

      await new Promise((res) => setTimeout(res, 1500)); // simulate API call

      toast.success("Sign Up Successful!");
      actions.resetForm();
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      actions.setSubmitting(false);
    }
  };

  const initialValues = {
    uname: "",
    fname: "",
    email: "",
    phone: "",
    dob: "",
    radioOptions: "",
    password: "",
    confirmPassword: "",
    checkOptions: [],
    position: "",
  };

  const selectItems = [
    { label: "Front-End", value: "front_end" },
    { label: "Back-End", value: "back_end" },
    { label: "Api-Call", value: "api_call" },
    { label: "Node-JS", value: "node_js" },
    { label: "Mobile Apps", value: "mobile_apps" },
  ];

  const radioOptions = [
    { key: "Male", value: "male" },
    { key: "Female", value: "female" },
    { key: "Others", value: "others" },
  ];

  const checkOptions = [
    { key: "HTML", value: "html" },
    { key: "CSS", value: "css" },
    { key: "JavaScript", value: "javascript" },
    { key: "SQlite & PHP", value: "sqlite_php" },
  ];

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={SignUpSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, isValid, dirty, isSubmitting }) => {
        const getErrorProps = (field) => ({
          error: errors[field] && touched[field],
          helperText: touched[field] && errors[field],
        });

        return (
          <Form autoComplete="off">
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}
            >
              <FormikControl
                control="input"
                type="text"
                label="Username"
                name="uname"
                {...getErrorProps("uname")}
              />
              <FormikControl
                control="input"
                type="text"
                label="Fullname"
                name="fname"
                {...getErrorProps("fname")}
              />
              <FormikControl
                control="input"
                type="email"
                label="Email Address"
                name="email"
                {...getErrorProps("email")}
              />
              <FormikControl
                control="input"
                type="text"
                label="Phone Number"
                name="phone"
                {...getErrorProps("phone")}
              />
              <FormikControl
                control="input"
                type={showPassword ? "text" : "password"}
                label="Password"
                name="password"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                {...getErrorProps("password")}
              />
              <FormikControl
                control="input"
                type="password"
                label="Confirm Password"
                name="confirmPassword"
                {...getErrorProps("confirmPassword")}
              />
              <FormikControl
                control="date"
                label="Date of Birth"
                name="dob"
                {...getErrorProps("dob")}
              />
              <Box sx={{ display: "flex", gap: 2 }}>
                <FormikControl
                  control="radio"
                  name="radioOptions"
                  label="Select Gender"
                  options={radioOptions}
                  sx={{ flex: 1 }}
                  {...getErrorProps("radioOptions")}
                />
                <FormikControl
                  control="checkbox"
                  name="checkOptions"
                  label="Select Course"
                  options={checkOptions}
                  row
                  sx={{ flex: 1 }}
                  {...getErrorProps("checkOptions")}
                />
              </Box>
              <FormikControl
                control="select"
                label="Select Program"
                name="position"
                options={selectItems}
                {...getErrorProps("position")}
              />
              <Button
                type="submit"
                disabled={!isValid || !dirty || isSubmitting}
                fullWidth
                variant="contained"
                endIcon={<SendIcon />}
                aria-label="Sign up"
                sx={{
                  mt: 4,
                  position: "relative",
                  borderRadius: "30px",
                  padding: "12px 24px",
                  "&:hover": { backgroundColor: "primary.light" },
                }}
              >
                Sign Up
                {isSubmitting && (
                  <CircularProgress
                    size={24}
                    color="inherit"
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                )}
              </Button>
            </Box>
          </Form>
        );
      }}
    </Formik>
  );
};

export default SignUp;
