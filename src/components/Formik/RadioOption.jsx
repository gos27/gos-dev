import React from "react";
import { Field } from "formik";
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
} from "@mui/material";

const RadioOption = ({ name, label, options = [], row = false }) => {
  return (
    <Field name={name}>
      {({ field, form, meta }) => {
        const isError = Boolean(meta.touched && meta.error);

        return (
          <FormControl component="fieldset" error={isError} fullWidth>
            <FormLabel
              component="legend"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              {label}
            </FormLabel>

            <RadioGroup
              row={row}
              aria-label={label}
              value={field.value || ""}
              onChange={(event) => form.setFieldValue(name, event.target.value)}
            >
              {options.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio />}
                  label={option.key}
                />
              ))}
            </RadioGroup>

            {isError && <FormHelperText>{meta.error}</FormHelperText>}
          </FormControl>
        );
      }}
    </Field>
  );
};

export default RadioOption;
