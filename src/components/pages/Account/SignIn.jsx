import React from "react";
import { Button, CircularProgress } from "@mui/material";
import { Formik, Form } from "formik";
import { LoginSchema } from "../../schema/index";
import FormikControl from "../../Formik/FormikControl";
import SendIcon from "@mui/icons-material/Send";
import { toast } from "react-toastify";

const SignIn = () => {
  const handleSubmit = async (values, actions) => {
    try {
      console.log("Submit Data:", values);

      await new Promise((res) => setTimeout(res, 1500)); // simulate API call

      toast.success("Login successful!");
      actions.resetForm();
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={LoginSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, isValid, dirty }) => (
        <Form autoComplete="off">
          <FormikControl
            control="input"
            type="email"
            label="Email"
            name="email"
          />

          <FormikControl
            control="input"
            type="password"
            label="Password"
            name="password"
          />

          <Button
            type="submit"
            disabled={!isValid || !dirty || isSubmitting}
            fullWidth
            variant="contained"
            endIcon={<SendIcon />}
            aria-label="Sign in"
            aria-busy={isSubmitting}
            sx={{
              mt: 4,
              position: "relative",
              borderRadius: "30px",
              padding: "12px 24px",
            }}
          >
            Submit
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
        </Form>
      )}
    </Formik>
  );
};

export default SignIn;
