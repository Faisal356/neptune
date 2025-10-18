import axiosInstance from "./apiClient";

class RoleService{

    getAllRoles(){
        const response = axiosInstance.get("role/roles");
        return response;
    }

    getRolebyId(roleId) {
        const response = axiosInstance.get(`role/roles/${roleId}`);
        return response
    }

    createRole(formData){
        const response = axiosInstance.post("role/roles",formData);
        return response;
    }

    deleteRole(id){
       const response = axiosInstance.delete(`role/roles/${id}/`);
       return response;
    }

    updateRole(formData,id){
        const response = axiosInstance.patch(`role/roles/${id}/`,formData);
        return response;
    }
}

export default new RoleService();