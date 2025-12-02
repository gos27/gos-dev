import React from "react";
import { ErrorMessage, useField } from "formik";
import {
  Checkbox,
  FormControl,
  FormGroup,
  FormLabel,
  FormControlLabel,
  FormHelperText,
} from "@mui/material";

const CheckBoxOption = ({ name, label, row, options = [] }) => {
  const [field, meta, helpers] = useField(name);

  const showError = Boolean(meta.touched && meta.error);

  return (
    <FormControl
      component="fieldset"
      error={showError}
      sx={{
        border: showError ? "2px solid red" : "2px solid transparent",
        p: 2,
        borderRadius: 4,
      }}
    >
      <FormLabel
        component="legend"
        htmlFor={name}
        sx={{ color: "primary.main", fontWeight: "bold" }}
      >
        {label}
      </FormLabel>

      <FormGroup row={row}>
        {options.map((option) => {
          const checked = field.value.includes(option.value);

          return (
            <FormControlLabel
              key={option.value}
              control={
                <Checkbox
                  checked={checked}
                  onChange={(event) => {
                    const newValue = event.target.checked
                      ? [...field.value, option.value]
                      : field.value.filter((val) => val !== option.value);

                    helpers.setValue(newValue);
                  }}
                />
              }
              label={option.key}
            />
          );
        })}
      </FormGroup>

      {showError && (
        <FormHelperText>
          <ErrorMessage name={name} />
        </FormHelperText>
      )}
    </FormControl>
  );
};

export default CheckBoxOption;
