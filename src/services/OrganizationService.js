import axiosInstance from "./apiClient";
class OrganizationService {

    getAllOrganization(){
        const response = axiosInstance.get('organization/');
        return response;
    }
    
    getorganizationbyId(organizationId) {
        const response = axiosInstance.get(`organization/${organizationId}`);
        return response
    }

    createOrganization(data){
        const response = axiosInstance.post('organization/',data);
        return response;
    }

    deleteOrganization(id){
        const response = axiosInstance.delete(`organization/${id}`);
        return response;
    }

    updateOrganization(id,data){
        const response = axiosInstance.patch(`organization/${id}`,data);
        return response;
    }

}

export default new OrganizationService();