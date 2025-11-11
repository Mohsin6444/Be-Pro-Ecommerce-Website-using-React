import React from 'react'

interface Inputform{
    type: string;
    name: string;
    value?: string|number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    checked?: boolean;
    error?: boolean; 

}

export default function Input({type,name,value,onChange,checked,error}: Inputform){
    return(
        <input 
        id={name}
        name={name}
        type={type}
        value={value} 
        onChange={onChange}
        checked={checked}
        className={error? "input-error": ""}
    />
    )
}