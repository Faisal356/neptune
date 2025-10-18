import axiosInstance, { axiosInstanceFile } from "./apiClient";

class FileService{

    getFiles(){
        const response  = axiosInstance.get(`document`);
        return response
    }

    getFile(id){
        const response  = axiosInstance.get(`label/${id}/documents`);
        return response
    }

    getLabels(){
        const response  = axiosInstance.get(`label`);
        return response
    }

    createLabels(data){
        const response  = axiosInstance.post(`label`,data);
        return response
    }

    uploadFile(files){
        console.log(files);
        const response  = axiosInstanceFile.post("document",files);
        return response;
    }

    deleteFile(labelId,id){
        const response = axiosInstance.delete(`document/${labelId}/${id}`);
        return response;
    }

    deleteLabel(labelId){
        const response = axiosInstance.delete(`label/${labelId}`);
        return response;
    }
}

export default new FileService();