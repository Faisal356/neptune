import { useEffect, useState } from "react";
import SettingService from "../services/SettingService";

const useSetting = (setLoading) => {
    const [ settings, setSettings ] = useState([]);
    const [error,setError] = useState("");

    useEffect(() => {
      const getUserSettings = () => {
        setLoading(prev => ({ ...prev, get: true }));
        SettingService.getUserSettings().then((response) => {
          setSettings(response.data.data);
          setLoading(prev => ({ ...prev, get: false }));
        }).catch((error) => {
          setError(error.message);
          setLoading(prev => ({ ...prev, get: false }));;
        });
      };
      getUserSettings();
    }, []);

    return {
        settings,
        setSettings,
        error
    }
}

export default useSetting;