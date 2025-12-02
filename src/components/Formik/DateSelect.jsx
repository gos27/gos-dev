import React from "react";
import { useField, useFormikContext } from "formik";
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

const DateSelect = ({ label, name, ...rest }) => {
  const { setFieldValue, touched, errors } = useFormikContext();
  const [field] = useField(name);

  const showError = touched[name] && errors[name];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <label htmlFor={name} style={{ marginBottom: "-15px" }}>
        Date of Birth
      </label>
      <DatePicker
        {...field}
        {...rest}
        label={label}
        value={field.value || null}
        onChange={(date) => setFieldValue(name, date)}
        slotProps={{
          textField: {
            fullWidth: true,
            error: Boolean(showError),
            helperText: showError ? errors[name] : "",
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default DateSelect;
//npm install @mui/material@7 @emotion/react @emotion/styled
//npm install @mui/x-date-pickers@7
//npm install @date-io/date-fns date-fns
