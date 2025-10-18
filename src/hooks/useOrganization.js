import { useEffect, useState } from "react";
import OrganizationService from "../services/OrganizationService";

const useOrganization = (setLoading) => {
  const [organizations, setOrganizations] = useState([]);
  const [error,setError] = useState("");

  const getAllOrganizations = async () => {
    setLoading((prev) => ({ ...prev, get: true }));
    OrganizationService.getAllOrganization()
      .then((response) => {
        if (response.data.status === 200) {
          setOrganizations(response.data.data);
        }
        setLoading((prev) => ({ ...prev, get: false }));
      })
      .catch((error) => {
        setError(error.message);
        setLoading((prev) => ({ ...prev, get: false }));
      });
  };

  useEffect(() => {
    getAllOrganizations();
  }, []);

  return {
    organizations,
    setOrganizations,
    error,
  };
};

export default useOrganization;
