import { useEffect, useState } from "react";
import Subscription from "../services/Subscription";

const useSubscription = (setLoading="") => {
    const [subscription, setsubscription] = useState([]);
    const [error,setError] = useState("");
 
    const getAllsubscription = async () => {
      setLoading((prev)=>({...prev,get:true}));
        Subscription.getSubscription()
          .then((response) => {
            if (response.status === 200) {
              setsubscription(response.data.data);
            }
            setLoading((prev)=>({...prev,get:false}));
          })
          .catch((error) => {
            setError(error.message);
            setLoading((prev)=>({...prev,get:false}));
          });
      };
    
      useEffect(() => {
        getAllsubscription();
    }, []);

    return {
        subscription,
        setsubscription,
        error
    }
}

export default useSubscription;