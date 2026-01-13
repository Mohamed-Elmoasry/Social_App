import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import UserPosts from '../UserPosts/UserPosts';
import ChangePassword from '../ChangePassword/ChangePassword';
import UploadProfilePhoto from '../UploadProfilePhoto/UploadProfilePhoto';

export default function Profile() {
  
  function UserData(){
    return axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

 let {data,isError,isLoading,error} = useQuery({
    queryKey: ["UserData"],
    queryFn: UserData,
    select: (data)=> data.data.user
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
    <div className='w-full md:w-[80%] lg:w-[60%] bg-slate-500 text-center mx-auto border-2 my-12 border-slate-800 rounded-lg p-4'>
      <img src={data.photo} className='size-[50px] mx-auto' alt="" />
      <p><span className='text-white font-bold'>Name:</span> {data.name}</p>
      <p><span className='text-white font-bold'>gender: </span> {data.gender}</p>
      <p><span className='text-white font-semibold'>email: </span>{data.email}</p>
      <p><span className='text-white font-semibold'>Birthday:</span> {data.dateOfBirth}</p>
    </div>

    <div className='w-full  md:w-[80%] lg:w-[60%] text-center flex flex-col gap-3  bg-slate-500 mx-auto border-2 my-12 border-slate-800 rounded-lg p-4'> 
      <ChangePassword/>
      <UploadProfilePhoto/>
    </div>

    <UserPosts id={data._id}/>
    
    </>
  )
}
