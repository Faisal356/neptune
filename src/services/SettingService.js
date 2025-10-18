import axiosInstance from "./apiClient";
class SettingService {

    getSettingbyId(setting_Id) {
        const response = axiosInstance.get(`configuration/config/${setting_Id}`);
        return response
    }

    getUserSettings(){
        const response = axiosInstance.get('configuration/list');
        return response;
    }

    createSetting(data){
        const response = axiosInstance.post(`configuration/create/bot-config`,data);
        return response;
    }

    getMode(data){
        const response = axiosInstance.post(`gpt-model`,{platform:data});
        return response;
    }

    deleteSetting(id){
        const response = axiosInstance.delete(`configuration/delete/${id}`);
        return response;
    }
    
    updateSetting(id,data){
        const response = axiosInstance.patch(`configuration/${id}`,data);
        return response;
    }
}

export default new SettingService();