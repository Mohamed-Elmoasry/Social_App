import  { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import z  from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { UserContext } from "../../Context/UserContext"



export default function Login() {
  let {setuserLogin} = useContext(UserContext)

  const [apiError, setApiError] = useState("")
  const [isLoding, setisLoding] = useState(false)
  const navgaite = useNavigate()
  const schem = z.object({
    email: z.email("invaild email"),
    password: z.string().regex( /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#!?@$%^&*-]).{8,}$/,
    "Password must include capital, small, number, special char & min length 8"), 
  }
)

  
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schem)
  })
  let {register,handleSubmit,formState} = form;

  function handleLogin(value){
    setisLoding(true)
   
    axios.post(`https://linked-posts.routemisr.com/users/signin`,value)
    .then((res)=>{
      console.log(res);
      if(res.data.message === "success"){
        setisLoding(false)
        localStorage.setItem("userToken", res.data.token)
        setuserLogin(res.data.token)
        navgaite("/")
      }
      
    }).catch((err)=>{
      console.log(err.response.data.error);
      setisLoding(false)
      setApiError(err.response.data.error)
      
    })
    
      
    
  }



  return (
    <>


      <form className="max-w-md mx-auto" onSubmit={handleSubmit(handleLogin)}>
        
          
        <div className="relative z-0 w-full mb-5 group my-25">
          {apiError && (<h1 className='bg-red-500 p-2 text-center text-amber-50 rounded-md font-bold'>{apiError}</h1>)}
          <input type="email" {...register("email")} id="email" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" "  />
          <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Email</label>
          {formState.errors.email && formState.touchedFields.email  ? (
            <p className='text-red-500 font-semibold text-center my-2'>
              {formState.errors.email.message}
            </p>
          ): ""}
        </div>

        <div className="relative z-0 w-full mb-5 group">
          <input type="password" {...register("password")} id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" "  />
          <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password</label>
          {formState.errors.password && formState.touchedFields.password  ? (
            <p className='text-red-500 font-semibold text-center my-2'>
              {formState.errors.password.message}
            </p>
          ): ""}
        </div>


        <button disabled={isLoding} type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
          {isLoding ? <i className='fas fa-spinner  fa-spin text-white'></i> :  "Login"}
          </button>
      </form>

    </>
  )
}

