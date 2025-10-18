import axiosInstance from "./apiClient";
class ConfigService {

    getConfig(){
        const response = axiosInstance.get(`configurations/`);
        return response;
    }

    saveConfig(data){
        const response = axiosInstance.post(`configurations/`,data);
        return response;
    }

    updateConfig(data,id){
        const response = axiosInstance.patch(`configurations/${id}/`,data);
        return response;
    }
}

export default new ConfigService();