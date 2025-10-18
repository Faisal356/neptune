import { useEffect, useState } from "react";
import PromptsService from "../services/PromptsService";
import { isAdminRole, isSuperRole } from "../libs/Role";
import { toast } from "react-toastify";

const usePrompt = (setLoading) => {
    const [ prompts, setPrompts ] = useState([]);
    const [error,setError] = useState("");

    useEffect(() => {
      const getUserPrompts = () => {
        setLoading(prev => ({ ...prev, get: true }));
        PromptsService.getUserPrompts().then((response) => {
          setPrompts(response.data.data);
          setLoading(prev => ({ ...prev, get: false }));
          // if(!isAdminRole && !isSuperRole){
          //   toast(response.data.msg);
          // }
        }).catch((error) => {
          setError(error.message);
          if(!isAdminRole && !isSuperRole){
            toast(error.response.data.msg);
          }
          setLoading(prev => ({ ...prev, get: false }));;
        });
      };
      getUserPrompts();
    }, []);

    return {
        prompts,
        setPrompts,
        error
    }
}

export default usePrompt;