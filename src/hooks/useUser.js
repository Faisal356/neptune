import { useEffect, useState } from "react";
import UserService from "../services/UserService";

const useUser = (setLoading) => {
  const [users, setUsers] = useState([]);
  const [error,setError] = useState("");

  const getAllUsers = async () => {
    setLoading((prev) => ({ ...prev, get: true }));
    UserService.getAllUser().then((response) => {
      if (response.data.status === 200) {
        setUsers(response.data.data);
      }
      setLoading((prev) => ({ ...prev, get: false }));
    }).catch((error)=>{
      setError(error.message);
      setLoading((prev) => ({ ...prev, get: false }));
    });
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return {
    users,
    setUsers,
    error
  };
};

export default useUser;
