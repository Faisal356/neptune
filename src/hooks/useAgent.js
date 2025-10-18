import { useEffect, useState } from "react";
import AgentService from "../services/AgentService";

const useAgent = (setLoading) => {
    const [ agents, setAgents ] = useState([]);
    const [error,setError] = useState("");

    useEffect(() => {
      const getUserAgents = () => {
        setLoading(prev => ({ ...prev, get: true }));
        AgentService.getUserAgents().then((response) => {
          setAgents(response.data.data);
          setLoading(prev => ({ ...prev, get: false }));
        }).catch((error) => {
          setError(error.message);
          setLoading(prev => ({ ...prev, get: false }));;
        });
      };
      getUserAgents();
    }, []);

    return {
        agents,
        error,
        setAgents
    }
}

export default useAgent;