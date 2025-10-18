import axiosInstance from "./apiClient";

class AuthService{

  login(data) {
    return axiosInstance.post("auth/login", data);
  }

  registerTwoFactorAuth(data) {
    return axiosInstance.post("auth/mfa/register", data);
  }

  disableTwoFactorAuth() {
    return axiosInstance.post("auth/mfa/disable");
  }

  verifyTwoFactor(data) {
    return axiosInstance.post("auth/mfa/verify", data);
  }
}

export default new AuthService();
