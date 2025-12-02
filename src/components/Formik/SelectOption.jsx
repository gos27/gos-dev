import React from "react";
import { useField, useFormikContext } from "formik";
import { TextField, MenuItem } from "@mui/material";

const SelectOption = ({
  label,
  name,
  options,
  placeholder = "Select...",
  ...rest
}) => {
  const { touched, errors } = useFormikContext();
  const [field] = useField(name);

  const showError = touched[name] && Boolean(errors[name]);

  return (
    <>
      <label htmlFor={name}>{label}</label>
      <TextField
        {...field}
        {...rest}
        select
        label={label}
        fullWidth
        error={showError}
        helperText={showError ? errors[name] : ""}
      >
        {/* Placeholder option */}
        <MenuItem value="" disabled>
          {placeholder}
        </MenuItem>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </>
  );
};
export default SelectOption;
