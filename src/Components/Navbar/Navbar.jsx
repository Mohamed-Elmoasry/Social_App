import  {  useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { UserContext } from "../../Context/UserContext";

export default function Navbar() {
let {userLogin,setuserLogin} = useContext(UserContext)

  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);

  function signout() {
    localStorage.removeItem("userToken");
    setuserLogin(null);
    setOpenMenu(false);
    navigate("/login");
  }

   function UserData(){
    return axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

 let {data} = useQuery({
    queryKey: ["UserData"],
    queryFn: UserData,
    select: (data)=> data.data.user
  })
  console.log(data);

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className=" flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3">
          <span className="self-center text-xl text-amber-50 font-semibold whitespace-nowrap">
            Social App
          </span>
        </Link>

        <div className="flex gap-2 items-center md:order-2 bg-violet-200 rounded-lg">
          {userLogin !==null ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((prev) => !prev)}
                className="flex text-sm rounded-full focus:ring-4 focus:ring-neutral-tertiary"
              >
                <img 
                  
                  className="w-8 h-8 rounded-full cursor-pointer"
                  src={data?.photo}
                  alt="user photo"
                />
              </button>

              {openMenu && (
  <div className="absolute right-0 mt-2 z-50 w-44 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg">

    <div className="px-4  py-3 text-sm border-b border-default">
      <span className="block text-heading font-medium">
        {data?.name}
      </span>
      <span className="block text-body truncate">
        {data?.email}
      </span>
    </div>

    <ul className="p-2 text-sm text-body font-medium">
      <li>
        <Link
          to="/profile"
          onClick={() => setOpenMenu(false)}
          className="block w-full p-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading"
        >
          Profile
        </Link>
      </li>

      <li>
        <span
          onClick={signout}
          className="cursor-pointer block w-full p-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading"
        >
          Sign out
        </span>
      </li>
    </ul>
  </div>
)}

            </div>
          ) : (
            <ul className="flex p-2 gap-3 ">
              <li>
                <Link to="/login" className="px-3 py-1 rounded-md transition-colors duration-300 hover:bg-blue-700 hover:text-white ">Login</Link>
              </li>
              <li>
                <Link to="/register" className="px-3 py-1 rounded-md transition-colors duration-300 hover:bg-blue-700 hover:text-white">Register</Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
