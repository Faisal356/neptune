export const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("session_id");
    localStorage.removeItem("role-type");
}