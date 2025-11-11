import React from 'react'
import { Controller,Control, FieldError } from 'react-hook-form'

interface Options{
    label: string
    value: string | number
}

interface Checkboxform{
    name : string
    label: string
    type : "checkbox"
    options: Options[]
    error?: FieldError
    control: Control<any>
}

export default function Checkboxform({
  type,
  name,
  label,
  control,
  error,
  options,
}: Checkboxform) {
  return (
    <div className="form-group">
      <label>
        {label}
        <span>*</span>
      </label>
      <br />
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const { value = [], onChange } = field;

          const handleCheckboxChange = (checkboxValue: string | number) => {
            const newValue = value.includes(checkboxValue)
              ? value.filter((v: string | number) => v !== checkboxValue)
              : [...value, checkboxValue];
            onChange(newValue);
          };

          return (
            <>
              {options.map((opt) => (
                <label key={opt.value}>
                  <input
                    type={type}
                    name={name}
                    value={opt.value}
                    checked={value.includes(opt.value)}
                    onChange={() => handleCheckboxChange(opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </>
          );
        }}
      />
      {error && <p className="error-msg">{error.message}</p>}
    </div>
  );
}

