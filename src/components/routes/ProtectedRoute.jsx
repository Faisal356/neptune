import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../../context/UserContext";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();  
  const {token:isAuthenticated} = useContext(UserContext);
  
  useEffect(()=>{
  if(isAuthenticated === null) navigate("/");
  },[])

  return isAuthenticated !== null ? children : null;
};

export default ProtectedRoute;