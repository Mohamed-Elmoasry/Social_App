import axios from "axios"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

export default function CreatePost() {

  let form = useForm({
    body: "",
    image: "",
  })

  let {register,handleSubmit} = form

  function handleAddPost(value){
    let mydata = new FormData()
    mydata.append("body", value.body)
    mydata.append("image", value.image[0])

    axios.post(`https://linked-posts.routemisr.com/posts`,mydata,{
      headers:{
        token: localStorage.getItem('userToken')
      }
    }).then((res)=>{
      if(res.data.message === "success"){
        toast.success("Post Added successfully")
      }
      console.log(res);
      
    }).catch((err)=>{
      toast.error(err.response.data.error)
      console.log(err);
      
    })
    
  }

  return (
    <div className="w-full md:w-[60%] lg:w-[80%] mx-auto  bg-slate-200 p-4 rounded-lg my-12">
      <form onSubmit={handleSubmit(handleAddPost)}>
        <div>
          <input type="text" 
          {...register("body")}
          className="w-full border-4 border-blue-950 rounded-lg p-4"
          placeholder="Post Details..."
          />
        </div>
        <div className="my-4">
          <label htmlFor="photo" className="bg-slate-400 w-full block p-4 text-center cursor-pointer">
            <i className="fa-solid fa-image fa-2xl"></i>
          </label>
          <input {...register("image")} type="file" className="hidden" id="photo"/>
        </div>
      
        <button className="bg-blue-700 text-white w-full p-3 rounded-lg cursor-pointer">Add Post</button>
      </form>
    </div>
  )
}
