import axiosInstance from "./apiClient";
class PromptsService {

    getAllPrompt(){
        const response = axiosInstance.get('prompt/');
        return response;
    }
    getPromptbyId(prompt_Id) {
        const response = axiosInstance.get(`prompt/prompts/${prompt_Id}/`);
        return response
    }

    getUserPrompts(){
        const response = axiosInstance.get('prompt');
        return response;a
    }

    createPrompt(data){
        const response = axiosInstance.post(`prompt/create/`,data);
        return response;
    }
    deletePrompt(id){
        const response = axiosInstance.delete(`prompt/${id}/`);
        return response;
    }
    
    updatePrompt(id,data){
        const response = axiosInstance.patch(`prompt/${id}/`,data);
        return response;
    }
}

export default new PromptsService();