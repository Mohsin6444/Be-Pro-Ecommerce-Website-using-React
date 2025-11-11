import React from "react";
import { Controller, Control, FieldError } from "react-hook-form";
import SelectBox from "../forminput/SelectBox";

interface Option {
  value: string | number;
  label: string;
}

interface SelectWrapperProps {
  label: string;
  name: string;
  control: Control<any>;
  options: Option[];
  error?: FieldError;
}

export default function SelectWrapper({
  label,
  name,
  control,
  options,
  error,
}: SelectWrapperProps) {
  return (
    <div className="input-field">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <SelectBox
            name={name}
            value={field.value}
            onChange={field.onChange}
            options={options}
            error={!!error}
          />
        )}
      />
      {error && <p className="error-msg">{error.message}</p>}
    </div>
  );
}
