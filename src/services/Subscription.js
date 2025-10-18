import axiosInstance from "./apiClient";

class Subscription {

    getSubscription() {
        const response = axiosInstance.get("subscriptions");
        return response
    }
    getSubscriptionbyId(subscriptionId) {
        const response = axiosInstance.get(`subscriptions/${subscriptionId}`);
        return response
    }

    createsubscription(data) {
        const response = axiosInstance.post("subscriptions", data);
        return response;
    }

    deletesubscription(id) {
        const response = axiosInstance.delete(`subscriptions/${id}`);
        return response;
    }

    updatesubscription(formData, id) {
        const response = axiosInstance.patch(`subscriptions/${id}`, formData);
        return response;
    }

    changeSubscription(userId, subId) {
        return axiosInstance.post(`/subscriptions/upgrade-subscription/${userId}/${subId}`);
    }

    renewSubscription(userId, formData) {
        return axiosInstance.post(`/subscriptions/renew/${userId}`, formData);
    }

}

export default new Subscription();