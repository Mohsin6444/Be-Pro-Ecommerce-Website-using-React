import React from 'react'
import { FieldError,Controller,Control } from 'react-hook-form'
import Input from '../forminput/Input'


interface Inputform{
    name: string
    label: string
    type: string
    error?: FieldError
    control: Control<any>
}

export default function Inputform({name,label,type,error,control}:Inputform){
    return(
        <div className="input-field">
            <label htmlFor={name}>{label}</label><span>*</span>
            <Controller name={name} control={control} render={({field}) =>(
                <Input
                    name={name}
                    type={type}
                    value={field.value}
                    onChange={field.onChange}
                    error={!!error}
                />
            )}/>
            {error && <p>Enter a {name}</p>}
        </div>
    )
}
