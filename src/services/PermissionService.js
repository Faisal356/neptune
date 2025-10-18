import axios from "axios";
import axiosInstance from "./apiClient";

class PermissionService{

    getAllPermission(){
        const response = axiosInstance.get("roles/permissions");
        return response;
    }
    
    getAllPermissions(roleId){
        const response = axiosInstance.get(`role/roles/${roleId}/permissions`);
        return response;
    }

    assignPermissionToRole(roleId,formData){
        const response = axiosInstance.post(`role/roles/${roleId}/multiple-permissions`,formData);
        return response;
    }

    updateRolePermission(formData,id){
        const response = axiosInstance.patch(`role/update-permissions/${id}`,formData);
        return response;
    }
}

export default new PermissionService();