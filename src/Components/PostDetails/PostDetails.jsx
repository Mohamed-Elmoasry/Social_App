import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom"
import Comment from "../Comment/Comment";


export default function PostDetails() {
  let {id} = useParams();

  function getSinglePost(){
    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

let {data,isError,isLoading,error} = useQuery({
    queryKey: ["getSinglePost"],
    queryFn: getSinglePost,
    select: (data)=> data?.data?.post
  })

  console.log(data);

  if (isError) {
    return <div className="flex justify-center items-center py-20 text-5xl text-red-500">{error.message}...404!</div>
  }
  if (isLoading) {
    return <div className="spinner">
      <div className="double-bounce1"></div>
      <div className="double-bounce2"></div>
    </div>
  }
  
  return (
    <>
     <div  className='w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-200 p-4 mx-auto'>
              <div className='flex justify-between items-center mb-4'>
                <div className='flex gap-3 items-center'>
                  <img src={data?.user.photo} className='size-[36px]' alt="" />
                  <p>{data?.user.name}</p>
                </div>
                <div className='text-xs text-slate-600'>
                  {data?.createdAt}
                </div>
              </div>
              {data?.body && <h2 className='mb-4'>{data?.body}</h2>}
              {data?.image && <img src={data?.image} className='w-full rounded-md' alt={data?.body} />}
              
              {data?.comments.map((comment)=> <Comment comment={comment}/>)}
    
            </div>
    </>
  )
}
