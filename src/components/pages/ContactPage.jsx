import React, { useEffect, useState } from "react";
import FormikControl from "../Formik/FormikControl";
import {
  Box,
  Button,
  Container,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";
import { Form, Formik } from "formik";
import { ContactSchema } from "../schema/index";
import SendIcon from "@mui/icons-material/Send";

const ContactPage = () => {
  const [loading, setLoading] = useState(false);

  const initialValues = {
    fname: "",
    email: "",
    phone: "",
    message: "",
    radioOptions: "",
    checkboxOptions: [],
    designation: "",
  };

  const radioOptions = [
    { key: "Google", value: "optionGoogle" },
    { key: "Television", value: "optionTelevision" },
    { key: "News Paper", value: "optionNews_paper" },
    { key: "Others", value: "optionOthers" },
  ];

  const designations = [
    { label: "Miss", value: "optionMiss" },
    { label: "Mrs", value: "optionMrs" },
    { label: "Mr", value: "optionMr" },
    { label: "Others", value: "optionOthers" },
  ];

  const pageTitle = "Contact";

  useEffect(() => {
    document.title = pageTitle || "GOS-DEV";
  }, [pageTitle]);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 1500));
      console.log("Contact Data: ", values);
      resetForm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      sx={{ backgroundColor: "primary.light", my: 4, py: 4, borderRadius: 3 }}
      maxWidth="sm"
    >
      <Typography
        variant="h3"
        color="#fff"
        backgroundColor="primary.main"
        borderRadius={3}
        mb={2}
        pt={3}
        height={60}
        sx={{ textAlign: "center", textTransform: "uppercase" }}
      >
        Contact US
      </Typography>

      <Paper elevation={4} sx={{ borderRadius: 3, padding: 4, mt: 5, mb: 2 }}>
        <Formik
          initialValues={initialValues}
          validationSchema={ContactSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isValid, dirty }) => {
            const errorProps = (field) => ({
              error: Boolean(errors[field] && touched[field]),
              helperText: touched[field] && errors[field],
            });

            return (
              <Form>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 3,
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <FormikControl
                        control="select"
                        name="designation"
                        id="designation"
                        options={designations}
                        fullWidth
                        label="Select Des."
                        {...errorProps("designation")}
                      />
                    </Box>
                    <Box sx={{ flex: 2, marginTop: "20px" }}>
                      <FormikControl
                        control="input"
                        type="text"
                        label="Fullname"
                        name="fname"
                        id="fname"
                        {...errorProps("fname")}
                      />
                    </Box>
                  </Box>

                  <FormikControl
                    control="input"
                    type="email"
                    label="Email"
                    name="email"
                    id="email"
                    {...errorProps("email")}
                  />
                  <FormikControl
                    control="input"
                    type="text"
                    label="Phone Number"
                    name="phone"
                    id="phone"
                    {...errorProps("phone")}
                  />

                  <FormikControl
                    control="radio"
                    label="How did you hear about us"
                    name="radioOptions"
                    id="radioOptions"
                    options={radioOptions}
                    row
                    sx={{ display: "flex", justifyContent: "space-evenly" }}
                    {...errorProps("radioOptions")}
                  />

                  <FormikControl
                    control="textarea"
                    id="message"
                    type="text"
                    label="Enter your message here"
                    placeholder="Enter your message here"
                    name="message"
                    {...errorProps("message")}
                  />

                  <Button
                    type="submit"
                    disabled={!isValid || !dirty || loading}
                    fullWidth
                    variant="contained"
                    endIcon={!loading && <SendIcon />}
                    sx={{
                      mt: 4,
                      position: "relative",
                      borderRadius: "30px",
                      padding: "12px 24px",
                      "&:hover": { backgroundColor: "primary.light" },
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      "Send"
                    )}
                  </Button>
                </Box>
              </Form>
            );
          }}
        </Formik>
      </Paper>
    </Container>
  );
};

export default ContactPage;
