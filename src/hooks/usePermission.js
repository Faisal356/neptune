import { useEffect, useState } from "react";
import PermissionService from "../services/RolePermissionService";

const usePermission = (setLoading) => {
    const [ permissions, setPermissions ] = useState([]);

    useEffect(() => {
        setLoading(prev => ({ ...prev, get: true }));
      const getUserPermissions = () => {
        PermissionService.getAllPermission().then((response)=>{
            if (response?.data?.status === 200) {
                setPermissions(response?.data?.data);
            }
            setLoading(prev => ({ ...prev, get: false }));
        }).catch((error)=>{
            setLoading(prev => ({ ...prev, get: false }));
        });
    }
      getUserPermissions();
    }, [])

    return {
        permissions,
        setPermissions
    }
}

export default usePermission;