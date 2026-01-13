import  { useState } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [apiError, setApiError] = useState("")
  const [isLoding, setIsLoding] = useState(false)
  const navigate = useNavigate()

  const schem = z.object({
    name: z.string().min(2, "Name is Required").max(18, "Max length is 18 chars"),
    email: z.string().email("Invalid email"),
    password: z.string().regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#!?@$%^&*-]).{8,}$/,
      "Password must include capital, small, number, special char & min length 8"
    ),
    rePassword: z.string(),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((date) => {
        const userDate = new Date(date);
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        return userDate < now
      }, "Can't be a future date"),
    gender: z.enum(["male", "female"], "Gender must be male or female")
  }).refine(
    (object) => object.password === object.rePassword,
    {
      message: "Password and rePassword not matched !!",
      path: ["rePassword"],
    }
  )

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schem)
  })

  let { register, handleSubmit, formState } = form;

  function handleRegister(value) {
    setIsLoding(true)
    setApiError("") // reset error on submit

    axios.post(`https://linked-posts.routemisr.com/users/signup`, value)
      .then((res) => {
        if (res.data.message === "success") {
          setIsLoding(false)
          navigate("/login")
        }
      })
      .catch((err) => {
        setIsLoding(false)
        setApiError(err.response?.data?.error || "Something went wrong")
      })
  }

  return (
    <form className="max-w-md mx-auto mt-10" onSubmit={handleSubmit(handleRegister)}>

      
      {apiError && (
        <div className="bg-red-500 text-white font-bold text-center p-3 rounded-md mb-5">
          {apiError}
        </div>
      )}

    
      <div className="relative z-0 w-full mb-5 group">
        <input type="text" {...register("name")} id="name"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
          placeholder=" " />
        <label htmlFor="name"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
          Enter Your Name
        </label>
        {formState.errors.name && formState.touchedFields.name && (
          <p className='text-red-500 font-semibold text-center my-2'>
            {formState.errors.name.message}
          </p>
        )}
      </div>

    
      <div className="relative z-0 w-full mb-5 group">
        <input type="email" {...register("email")} id="email"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
          placeholder=" " />
        <label htmlFor="email"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
          Enter Your Email
        </label>
        {formState.errors.email && formState.touchedFields.email && (
          <p className='text-red-500 font-semibold text-center my-2'>
            {formState.errors.email.message}
          </p>
        )}
      </div>

     
      <div className="relative z-0 w-full mb-5 group">
        <input type="password" {...register("password")} id="password"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
          placeholder=" " />
        <label htmlFor="password"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
          Enter Your Password
        </label>
        {formState.errors.password && formState.touchedFields.password && (
          <p className='text-red-500 font-semibold text-center my-2'>
            {formState.errors.password.message}
          </p>
        )}
      </div>

      
      <div className="relative z-0 w-full mb-5 group">
        <input type="password" {...register("rePassword")} id="rePassword"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
          placeholder=" " />
        <label htmlFor="rePassword"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
          Enter Your Re-Password
        </label>
        {formState.errors.rePassword && formState.touchedFields.rePassword && (
          <p className='text-red-500 font-semibold text-center my-2'>
            {formState.errors.rePassword.message}
          </p>
        )}
      </div>

     
      <div className="relative z-0 w-full mb-5 group">
        <input type="date" {...register("dateOfBirth")} id="dateOfBirth"
          className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" />
        <label htmlFor="dateOfBirth"
          className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
          Date of Birth
        </label>
        {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth && (
          <p className='text-red-500 font-semibold text-center my-2'>
            {formState.errors.dateOfBirth.message}
          </p>
        )}
      </div>

     
      <div className='flex gap-3 mb-5'>
        <div className="flex items-center">
          <input id="male" type="radio" value="male" {...register("gender")}
            className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border appearance-none" />
          <label htmlFor="male" className="select-none ms-2 text-sm font-medium text-heading">Male</label>
        </div>
        <div className="flex items-center">
          <input id="female" type="radio" value="female" {...register("gender")}
            className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border appearance-none" />
          <label htmlFor="female" className="select-none ms-2 text-sm font-medium text-heading">Female</label>
        </div>
      </div>
      {formState.errors.gender && formState.touchedFields.gender && (
        <p className='text-red-500 font-semibold text-center my-2'>
          {formState.errors.gender.message}
        </p>
      )}

     
      <button disabled={isLoding} type="submit"
        className="text-white cursor-pointer bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full">
        {isLoding ? <i className='fas fa-spinner fa-spin text-white'></i> : "Submit"}
      </button>
    </form>
  )
}
