import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import z from "zod"

export default function ChangePassword() {
  const [isShow, setIsShow] = useState(false)
  const [isLoding] = useState(false)

  const schem = z.object({
    password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#!?@$%^&*-]).{8,}$/,
      "Password must include capital, small, number, special char & min length 8"),
    newPassword: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#!?@$%^&*-]).{8,}$/,
      "rePassword must include capital, small, number, special char & min length 8"),
  })

  let form = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
    resolver: zodResolver(schem)
  })



  function getChangePassword(value) {
    console.log(value);
    return axios.patch(`https://linked-posts.routemisr.com/users/change-password`, value, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    }).then((res) => {
      console.log(res);
      if (res.data.message == "success") {
        localStorage.setItem("userToken", res.data.token)
        toast.success("Password Change successFully")
        setIsShow(false)
      }

    }).catch((err) => {
      console.log(err);
      toast.error("can't Change Password")

    })


  }

  let { register, handleSubmit, formState } = form;

  function changeShow() {
    setIsShow(!isShow)
  }
  return (
    <>



      <button onClick={changeShow} data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white inline-flex w-fit
 cursor-pointer bg-brand box-border border border-transparent mx-auto hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
        Change Password
      </button>

      {isShow && <div id="authentication-modal" aria-hidden="true" className="flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
        <div className="relative p-4 w-full max-w-md max-h-full">

          <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">

            <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
              <h3 className="text-lg font-medium text-heading">
                Create Change Password
              </h3>
              <button onClick={changeShow} type="button" className="text-body cursor-pointer bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" data-modal-hide="authentication-modal">
                <i className="fas fa-close"></i>
                <span className="sr-only">Close modal</span>
              </button>
            </div>

            <form onSubmit={handleSubmit(getChangePassword)} action="#" className="pt-4 md:pt-6">


              <div>

                <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your Current Password</label>
                {formState.errors.password && formState.touchedFields.password ? (
                  <p className='text-red-500 font-semibold text-center my-2'>
                    {formState.errors.password.message}
                  </p>
                ) : ""}
                <input {...register("password")} type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
              </div>

              <div>
                <label htmlFor="rePassword" className="block mb-2.5 text-sm font-medium my-4 text-heading">Your NewPassword</label>
                {formState.errors.newPassword && formState.touchedFields.newPassword ? (
                  <p className='text-red-500 font-semibold text-center my-2'>
                    {formState.errors.newPassword.message}
                  </p>
                ) : ""}
                <input {...register("newPassword")} type="password" id="rePassword" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
              </div>



              <button disabled={isLoding} type="submit" className="text-white  bg-brand box-border border border-transparent my-5 cursor-pointer hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3"> 
                {isLoding ? <i className='fas fa-spinner fa-spin text-white'></i> : "Change Your Password"}
              </button>
            </form>
          </div>
        </div>
      </div>}


    </>
  )
}
