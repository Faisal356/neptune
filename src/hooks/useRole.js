import { useEffect, useState } from "react";
import RoleService from "../services/RoleService";


const useRole = (setLoading) => {
  const [roles, setRoles] = useState([]);
  const [rolesData, setRolesData] = useState([]);
  const [error,setError] = useState("");

  const getAllRolePermission = async () => {
    setLoading((prev)=>({...prev,get:true}));
    RoleService.getAllRoles()
      .then((response) => {
        if (response.status === 200) {
          setRoles(response?.data?.data);
        }
        setLoading((prev)=>({...prev,get:false}));
      })
      .catch((error) => {
        setError(error.message)
        setLoading((prev) => ({ ...prev, get: false }));
      });
  };

  const getAllRoles = async () => {
    setLoading((prev) => ({ ...prev, get: true }));
    RoleService.getAllRoles()
      .then((response) => {
        if (response.status === 200) {
          setRolesData(response?.data?.data);
        }
        setLoading((prev) => ({ ...prev, get: false }));
      })
      .catch((error) => {
        setError(error.message)
        setLoading((prev) => ({ ...prev, get: false }));
      });
  };

  useEffect(() => {
    getAllRolePermission();
    getAllRoles();
  }, []);

  return {
    roles,
    error,
    setRoles,
    rolesData,
    setRolesData
  };
};

export default useRole;
