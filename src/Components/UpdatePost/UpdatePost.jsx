import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";


export default function UpdatePost({id}) {
   const [isShow, setIsShow] = useState(false)
   let queryClient = useQueryClient()
 const form = useForm({
  defaultValues: {
    body: "",
    image: "",
  }
  })
  let {handleSubmit,register} = form

  async function getUpdatePost(value){
    console.log(value.body);
    console.log(value.image[0]);
    const mydata = new FormData()
    mydata.append("body", value.body)
    mydata.append("image", value.image[0])

    axios.put(`https://linked-posts.routemisr.com/posts/${id}`,mydata,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    }).then((res)=>{
      if(res.data.message === "success"){
        toast.success("Updated Post successFully")
        setIsShow(false)
        queryClient.invalidateQueries({queryKey: ["UserPosts"]})
        
        
      }
      console.log(res);
      
    }).catch((err)=>{
      toast.error(err.response.data.error)
      console.log(err);
      
    })
  }



  function toggleShow(){
    setIsShow(true)
  }

  
  return (
    <>
 
<button  onClick={toggleShow} data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white w-full my-4 bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base cursor-pointer px-4 py-2.5 focus:outline-none" type="button">
  Update Post
</button>

{isShow && <div id="authentication-modal"  aria-hidden="true" className=" flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
    <div className="relative p-4 w-full max-w-md max-h-full">
        
        <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
            
            <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                <h3 className="text-2xl  font-bold text-blue-950">
                    Create Comment
                </h3>
                <button onClick={()=> setIsShow(false)} type="button" className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" data-modal-hide="authentication-modal">
                   <i className="fas fa-close cursor-pointer"></i>
                    <span className="sr-only cursor-pointer">Close modal</span>
                </button>
            </div>
            
            <form  onSubmit={handleSubmit(getUpdatePost)} className="pt-4 md:pt-6">
                <div className="mb-4">
                    <label htmlFor="comment" className="block mb-2.5 text-sm font-medium text-heading">Add Text</label>
                    <input {...register("body")} type="text" id="comment" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                     placeholder="Post Details..."  />
                </div>

                <div>
                    <input {...register("image")} type="file" id="image"  className="hidden bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand  w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                     placeholder=""  />
                     <label htmlFor="image" className="flex justify-center my-7 bg-slate-500 p-5 cursor-pointer">
                      <i className="fa-solid fa-image fa-2xl"></i>
                     </label>
                </div>
                
                <button  type="submit" className="text-white cursor-pointer bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">
                  Update Post</button>
            </form>
        </div>
    </div>
</div> }


    </>
  )
    
  
}
