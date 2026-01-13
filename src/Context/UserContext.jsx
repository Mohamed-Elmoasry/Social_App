/* eslint-disable react-refresh/only-export-components */

import { createContext, useState } from "react";
export const UserContext = createContext();

export default function UserContextProvider(props) {
  const [userLogin, setuserLogin] = useState(localStorage.getItem("userToken"));

  return (
    <UserContext.Provider value={{ userLogin, setuserLogin }}>
      {props.children}
    </UserContext.Provider>
  );
}
