import axiosInstance from "./apiClient";
class UserService {
  getAllUser() {
    return axiosInstance.get("user/users");
  }

  getUserById(id) {
    return axiosInstance.get(`user/users/${id}`);
  }
  
  createUser(formData) {
    return axiosInstance.post("user/users", formData);
  }

  deleteUserById(id) {
    return axiosInstance.delete(`user/users/${id}`);
  }

  updateUserById(formData, id) {
    return axiosInstance.patch(`user/users/${id}`, formData);
  }
}

export default new UserService();
