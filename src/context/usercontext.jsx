import React, { createContext, useContext, useEffect, useState } from 'react';
import { authdatacontext } from '../context/authcontext';
import axios from 'axios';

// ✅ Create the context
export const userdatacontext = createContext();

function Usercontext({ children }) {
  const [userdetail, setuserdetail] = useState(null);

  // ✅ Use server URL from auth context
  const { serverurl } = useContext(authdatacontext);

  const getuserdetail = async () => {
    try {
      const result = await axios.get(`${serverurl}/api/user/getuser`, {
        withCredentials: true,
      });
      console.log(result);
      setuserdetail(result.data);
    } catch (error) {
      setuserdetail(null);
      console.error("Error while fetching user detail:", error);
    }
  };

  useEffect(() => {
    getuserdetail();
  }, []);

  const value = {
    userdetail,
    setuserdetail,
    getuserdetail,
  };

  // ✅ Use correct capitalization for Provider
  return (
    <userdatacontext.Provider value={value}>
      {children}
    </userdatacontext.Provider>
  );
}

export default Usercontext;
