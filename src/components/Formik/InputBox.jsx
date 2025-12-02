import React from "react";
import { useField } from "formik";
import { TextField } from "@mui/material";

const InputBox = ({ label, name, ...rest }) => {
  const [field, meta] = useField(name);

  const showError = meta.touched && Boolean(meta.error);

  return (
    <div style={{ marginBottom: "10px" }}>
      <TextField
        {...field}
        {...rest} // <-- Now safe, doesn't pass into <div>
        label={label}
        fullWidth
        variant="outlined"
        error={showError}
        helperText={showError ? meta.error : ""}
      />
    </div>
  );
};

export default InputBox;
