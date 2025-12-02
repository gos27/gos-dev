import React from "react";
import { useField } from "formik";
import { TextField, Box } from "@mui/material";

const TextArea = ({ label, name, id, ...rest }) => {
  const [field, meta] = useField(name);
  const fieldId = id || name;

  return (
    <Box mb={2}>
      <TextField
        {...field}
        {...rest}
        id={fieldId}
        fullWidth
        variant="outlined"
        label={label}
        multiline
        rows={6}
        error={meta.touched && Boolean(meta.error)}
        helperText={meta.touched && meta.error ? meta.error : ""}
      />
    </Box>
  );
};

export default TextArea;
