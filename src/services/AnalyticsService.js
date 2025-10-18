import axiosInstance from "./apiClient";
class AnalyticsService {

    getAllTotals(){
        const response = axiosInstance.get('analytics/overall');
        return response;
    }

    getAllUserCounts(data){
        const response = axiosInstance.post('analytics/users/total-tokens',data);
        return response;
    }

    getAllOrganizationCounts(data){
        const response = axiosInstance.post('analytics/organizations/total-tokens',data);
        return response;
    }

    getAllAgentCounts(){
        const response = axiosInstance.get('analytics/agents/total-tokens');
        return response;
    }

    getAllTokenCounts(data){
        const response = axiosInstance.post('analytics/overall/usage-tokens',data);
        return response;
    }

    gatAllActiveUsers(data){
        const response = axiosInstance.post('analytics/total/active-users',data);
        return response;
    }

    totalTokenOrganizations(data){
        const response = axiosInstance.post('analytics/total-created/orgaizations',data);
        return response;
    }

    totalTokenAgents(data){
        const response = axiosInstance.post('analytics/total-created/agents',data);
        return response;
    }

    totalTokenCosts(data){
        const response = axiosInstance.post('analytics/overall/usage-tokens',data);
        return response;
    }
}

export default new AnalyticsService();