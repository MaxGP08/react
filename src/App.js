// import React, {useRef} from 'react';

// const UncontrolledForm = () => {
//   const nameInputRef = useRef(null);
//   const emailInputRef = useRef(null);
//   const fileInputRef = useRef(null);

//   const handlleSubmit = (event) =>{
//     event.preventDefault();

//     const name = nameInputRef.current.value;
//     const email = emailInputRef.current.value;
//     const file = fileInputRef.current.files[0];

//     const formData = new FormData();
//     formData.append('name', name);
//     formData.append('email', email);
//     if(file){
//       formData.append('avatar', file);
//     }

//     console.log('Данные формы:',{
//       name,
//       email, 
//       fileName: file ? file.name : 'Файл не выбран'
//     });

//     // Пример отправки на бекенд 
//     /*
//     fetch('/api/submit-form',{
//       method: 'POST',
//       body: formData
//     })
//     .then(response => response.json())
//     .then(data => console.log('Успех:', data))
//     .catch(error => console.error('Ошибка:', error))'
//     */
//   };
//   return(
//     <div className="form-container">
//       <h2>Неконтролируемая форма</h2>
//       <form onSubmit={handlleSubmit}>
//         <div className="form-group">
//           <label htmlFor="name">Имя:</label>
//           {/* input управляется DOM, React только получается через ref */}
//           <input
//             type="text"
//             id="name"
//             ref={nameInputRef}
//             defaultValue=""
//             placeholder="Введите ваше имя"
//           >
//           </input>
//         </div>
//         <div className="form-group">
//           <label htmlFor="avatar">Аватар</label>
//           {/* File input всегда неконтролируемый из-за безопасности браузера */}
//           <input
//             type="file"
//             id="avatar"
//             ref={fileInputRef}
//             accept="image/*"
//           ></input>
//         </div>

//         <button type='submit'>Отправить</button>
//       </form>
//     </div>
//   )
// };
// export default UncontrolledForm

import { useEffect, useState } from "react";

const ControlledForm = () =>{
  // Состояние для каждого поля формы
  const[formData, setFormData] = useState({
    username:'',
    email:'',
    bio:'',
    subscribe:false,
    category:'tech'
  });

  //Состояние для ошибок валидация
  const[errors,setErrors] = useState({});

  const[isSubmiting, setIsSubmiting] = useState(false);

  const validateForm=()=>{
    const newErrors = {};
    if (!formData.username.trim()){
      newErrors.username = 'Имя пользователя обязательно';
    }else if(!formData.username.length < 3){
      newErrors.username = 'Имя должно быть не менее 3 символов';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email){
      newErrors.email = 'Email обязателен';
    }else if(!emailRegex.test(formData.email)){
      newErrors.email = "Неверный формат-+ email";
    }
    return newErrors;
  };

  const handleInputChange = (event) => {
    const{name, value, type, checked} = event.target;

    setFormData(prevState => ({
      ...prevState,
      [name]:type === 'checkbox' ? checked : value
    }));
    if (errors[name]){
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]:''
      }));
    }
  };

  useEffect(() => {
    const fetchUserData = async()=>{
      setTimeout(()=>{
        setFormData({
          username:'JohnDoe',
          email: 'john@example.com',
          bio: 'Fullstack-разработчик',
          subscribe: true,
          category: 'tech'
        }, 1000);
      })
    };
    fetchUserData();
  }, []);

  const handleSubmit = async(event) =>{
    event.preventDefault();

    const validationErrors = validateForm();
    if(Object.keys(validationErrors).length > 0){
      setErrors(validationErrors);
      return;
    }
    setIsSubmiting(true);

    try{
      console.log('Отправка данных на сервер:', formData);

      /*const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers:{
        'Content-Type': 'application-json',
        },
        body: stringify(formData),
      })
      if(response.ok){
        throw new Error('Ошибка сервера');
      }  

      const result = await response.json();
      console.log('Успешное обновление:', result);
      */

      //имитация успешного ответа
      setTimeout(() =>{
        alert('Данные успешно сохранены!');
        setIsSubmiting(false);
      }, 1500);
    }catch(error){
      console.error('Ошибка при отправке:', error);
      alert('Произощла ошибка при сохранении данных');
      setIsSubmiting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      username:'',
      email:'',
      bio: '',
      subscribe: false,
      category: 'tech'
    });
    setErrors({});
  };
  return(
    <div className="form-container">
      <h2>Контролируемая форма</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Имя пользователя:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Введите имя"
            className={errors.username ? 'error' : ''}
          >
          </input>
          {errors.username&&(
            <span className="error-message">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="email@example.com"
            className={errors.email? 'error' : ''}
          >
          </input>
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="bio">Биография:</label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            placeholder="Расскажите о себе..."
            rows="4"
          ></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="category">Категория:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
          </select>
        </div>

        <div className="form-group checkbox">
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleInputChange}
            >
            </input>
            Подписаться на рассылку
          </label>
        </div>
        <div className="form-actions">
          <button
            type="submit"
            disabled={isSubmiting}
          >
            {isSubmiting ? 'Отправка...' : 'Сохранить'}
          </button>
          <button
          onClick={handleReset}
          disabled={isSubmiting}
          >Сбросить</button>
        </div>
      </form>

      {/* Блок для отображения текущего состояния(для демонстрации) */}
      <div className="state-preview">
        <h3>Текущее состояние формы:</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  )
}
export default ControlledForm;
