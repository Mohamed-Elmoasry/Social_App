import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function UploadProfilePhoto() {
  const [isShow, setIsShow] = useState(false)
  const [isLoding] = useState(false)

  

  let form = useForm({
    defaultValues: {
     photo: "",
    },
  
  })



  function handleUploadPhoto(value) {
    console.log(value.photo[0]);
    let myDate = new FormData()
    myDate.append("photo",value.photo[0])

    axios.put(`https://linked-posts.routemisr.com/users/upload-photo`,myDate,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    }).then((res)=>{
      console.log(res);
      if(res.data.message === "success")
      toast.success(res.data.message)
      setIsShow(false)
      
    }).catch((err)=>{
      
      toast.error(err.response.data.error)
      
    })
  }

  let { register, handleSubmit } = form;

  function changeShow() {
    setIsShow(!isShow)
  }

  return (
    <>



      <button onClick={changeShow} data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white inline-flex w-fit
 cursor-pointer bg-brand box-border mx-auto border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
        Update Photo
      </button>

      {isShow && <div id="authentication-modal" aria-hidden="true" className="flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
        <div className="relative p-4 w-full max-w-md max-h-full">

          <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">

            <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
              <h3 className="text-lg font-medium text-heading">
                  Upload Photo
              </h3>
              <button onClick={changeShow} type="button" className="text-body cursor-pointer bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" data-modal-hide="authentication-modal">
                <i className="fas fa-close"></i>
                <span className="sr-only">Close modal</span>
              </button>
            </div>

            <form onSubmit={handleSubmit(handleUploadPhoto)} action="#" className="pt-4 md:pt-6">


              <div >
                <input {...register("photo")} type="file" id="photo" className="hidden bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand  w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
                <label htmlFor="photo" className=" flex items-center justify-center gap-3 p-5 cursor-pointer bg-red-400">
                   <i className="fa-solid fa-image fa-2xl"></i>
                </label>
               
              </div>

              



              <button disabled={isLoding} type="submit" className="text-white  bg-brand box-border border border-transparent my-5 cursor-pointer hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">
                {isLoding ? <i className='fas fa-spinner fa-spin text-white'></i> : "Confirm Upload Photo"}
              </button>
            </form>
          </div>
        </div>
      </div>}


    </>
  )
}
