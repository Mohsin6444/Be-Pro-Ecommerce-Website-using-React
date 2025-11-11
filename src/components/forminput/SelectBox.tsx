import React from 'react'

interface Option{
    label: string;
    value: string | number;
}

interface Selectoption{
    name: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: Option[]
    error?: boolean
}

export default function SelectBox({name,value,onChange,options,error}:Selectoption){
    return(
        <select 
            name={name}
            value={value}
            onChange={onChange}
            className={error? "input-error": "" }
        >
            <option value="">Select {name}</option>
            {options.map((opt) => (
                <option value={opt.value} key={opt.value}>{opt.label}</option>
            ))}
        </select>
    )
}
