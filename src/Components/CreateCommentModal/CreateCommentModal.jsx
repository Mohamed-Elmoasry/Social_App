import axios from "axios"
import { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

export default function CreateCommentModal({postId}) {
  const [isShow, setIsShow] = useState(false)

 const form = useForm({
  defaultValues: {
    content: "",
    post: postId,
  }
  })
  let {handleSubmit,register} = form

  async function addComment(value){
    //console.log(value);
  try {
    let res = await axios.post(`https://linked-posts.routemisr.com/comments`,value,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
    console.log(res);
    if(res.data.message === "success"){
      toast.success("comment added successfuly")
      setIsShow(false)
      

    }
  } catch (error) {
    toast.error("can't add this comment rigth now")
    console.log(error);
    
    
  }
    
    
    
  }



  function toggleShow(){
    setIsShow(true)
  }

  
  return (
    <>
 
<button  onClick={toggleShow} data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white w-full my-4 bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base cursor-pointer px-4 py-2.5 focus:outline-none" type="button">
  Add Comment 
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
                    <span className="sr-only">Close modal</span>
                </button>
            </div>
            
            <form onSubmit={handleSubmit(addComment)} action="#" className="pt-4 md:pt-6">
                <div className="mb-4">
                    <label htmlFor="comment" className="block mb-2.5 text-sm font-medium text-heading">Add Comment</label>
                    <input {...register("content")} type="text" id="comment" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Comment"  />
                </div>

                <div>
                    <label htmlFor="postid" className="block mb-2.5 text-sm font-medium text-heading"></label>
                    <input value={postId} {...register("post")} type="hidden" id="postid" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="•••••••••"  />
                </div>
                
                <button  type="submit" className="text-white cursor-pointer bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3">Add Comment</button>
            </form>
        </div>
    </div>
</div> }


    </>
  )
}
