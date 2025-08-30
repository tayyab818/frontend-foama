import React, { createContext } from 'react';

const authdatacontext = createContext();

function Authcontext({ children }) {
  const serverurl = "http://192.168.100.13:8000";

  const value = {
    serverurl,
  };

  return (
    <authdatacontext.Provider value={value}>
      {children}
    </authdatacontext.Provider>
  );
}

export { authdatacontext };
export default Authcontext;
