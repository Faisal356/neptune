import axiosInstance from "./apiClient";
class ChatService {

    sendQuery(data,id){
        const response = axiosInstance.post(`chat/public/customer-service/stream/${id}/`,data);
        return response;
    }
    
    getUserSessions(id){
        const response = axiosInstance.get(`chat/user_sessions/${id}`);
        return response;
    }

    loadSession(item){
        const response = axiosInstance.get(`chat/load_session/${item}`);
        return response;
    }

    deleteSession(item){
        const response = axiosInstance.delete(`chat/delete_session/${item}`);
        return response;
    }

    addRating(data){
        const response = axiosInstance.post(`chat/ratings/add/`,data);
        return response;
    }

    getRating(id){
        const response = axiosInstance.get(`chat/ratings/session/${id}`);
        return response;
    }

}

export default new ChatService();