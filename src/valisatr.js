const validators = {
    email:(value) =>{
        if (!value) return 'Email обязателен';
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){
            return 'Неверный формат email'
        }
        return null;
    },
    password:(value) => {
        const errors = [];
        if(value.length<8) errors.push('Минимум 8 символов');
        if(!/[A-Z]/.test(value)) errors.push('Хотя бы одна заглавная буква');
        if (!/[0-9]/.test(value)) errors.push('Хотя бы одна цифра');
        return errors.length > 0 ? errors.join(', '): null;   
    }
};

import{ useForm } from 'react-hook-form';

const {register, handleSubmit, formState:{errors}} = useForm();

<input {...register("email",{
    required: "Email обязателен",
    pattern:{
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Неверный формат EMAIL"
    }
})} />
