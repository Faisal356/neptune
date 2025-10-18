const storedRoleType = localStorage.getItem("role-type");
        
// Determine if the user has admin role based on the stored role type

export const isSuperRole =
  storedRoleType?.toLowerCase() === "Super" ||
  storedRoleType?.toUpperCase() === "SUPER";
export const isAdminRole =
  storedRoleType?.toLowerCase() === "Admin" ||
  storedRoleType?.toUpperCase() === "ADMIN";