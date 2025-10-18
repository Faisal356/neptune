import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../../context/UserContext";

const AuthRedirect = ({ children }) => {
  const navigate = useNavigate();  
  const {token:isAuthenticated} = useContext(UserContext);
  
  useEffect(()=>{
  if(isAuthenticated !== null) navigate("/home");
  },[])

  return isAuthenticated === null ? children : null;
};

export default AuthRedirect;