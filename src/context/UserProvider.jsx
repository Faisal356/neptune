import React, { useEffect, useReducer, useState } from 'react'
import UserContext from './UserContext'

const initialState = {
    user:JSON.parse(localStorage.getItem("user")) || null,
    token:localStorage.getItem("token") || null
}

const UserProvider = ({children}) => {

  const [user,setUser] = useState(initialState?.user);
  const [token,setToken] = useState(initialState?.token);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  return (
    <UserContext.Provider value={{user,token}}>
        {children}
    </UserContext.Provider>
  )
}

export default UserProvider