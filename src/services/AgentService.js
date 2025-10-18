import axiosInstance from "./apiClient";
class AgentService {

    getAgentbyId(agent_Id) {
        const response = axiosInstance.get(`agent/${agent_Id}`);
        return response
    }

    getUserFilesForAgent(){
        const response = axiosInstance.get(`files/list/user`);
        return response 
    }

    getUserAgents(platform){
        console.log(platform);
        const response = axiosInstance.get(`agent/models/${platform}`);
        return response;
    }

    createAgent(data){
        const response = axiosInstance.post(`agent/create`,data);
        return response;
    }

    deleteAgent(id){
        const response = axiosInstance.delete(`agent/delete/${id}`);
        return response;
    }

    deleteLogs(id){
        const response = axiosInstance.delete(`logs/${id}`);
        return response;
    }
    
    updateAgent(id,data){
        const response = axiosInstance.patch(`agent/update/${id}`,data);
        return response;
    }

    AgentLogs(id,status){
        const response = axiosInstance.get(`logs/${status}/${id}`);
        return response;
    }
}

export default new AgentService();