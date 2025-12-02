import React from "react";
import CheckBoxOption from "./CheckBoxOption";
import InputBox from "./InputBox";
import RadioOption from "./RadioOption";
import SelectOption from "./SelectOption";
import TextArea from "./TextArea";
import DateSelect from "./DateSelect";

const FormikControl = ({ control, ...rest }) => {
  // Remove props only meant for TextField
  const { helperText, error, ...cleanProps } = rest;

  switch (control) {
    case "input":
      return <InputBox {...rest} />;
    case "radio":
      return <RadioOption {...rest} />;
    case "select":
      return <SelectOption {...rest} />;
    case "textarea":
      return <TextArea {...rest} />;
    case "checkbox":
      return <CheckBoxOption {...rest} />;
    case "date":
      return <DateSelect {...rest} />;
    default:
      console.warn(`Unknown control type: ${control}`);
      return <SomeOtherControl {...cleanProps} />; // Others should NOT
  }
};

export default FormikControl;
