import React, { useContext, useMemo, useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import useSubscription from "../../../hooks/useSubscription";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";
import Subscription from "../../../services/Subscription";

const Upgrade = ({hideModal,selectedData,setSelectedData,setUsers,users}) => {
  const [loading, setLoading] = useState({
    get: false,
    create: false,
  });

  const {subscription} = useSubscription(setLoading);

  const [subscriptionId,setSubscriptionId] = useState(selectedData.subscription_id);

  const changeSubscription = (id) => {
    setSubscriptionId(id);
  }

  const handleChangeSubscription = () => {
    setLoading((prev)=>({...prev,create:true}));
    Subscription.changeSubscription(selectedData.user_id,subscriptionId)
    .then((response) => {
      if (response.data.status === 200) {
        setSubscriptionId(response.data.data.subscription_id);
        setSelectedData(response.data.data);
        const findIndex = users.findIndex(item => item.username === response.data.data.username);
        console.log(findIndex);
        if (findIndex !== -1) {
          const updatedUsers = [...users];
          updatedUsers.splice(findIndex, 1,response.data.data);
          setUsers(updatedUsers);
        }
        hideModal();
      }
      toast(response.data.msg);
      setLoading((prev)=>({...prev,create:false}));
    })
    .catch((error) => {
      toast(error.response.data.msg);
      setLoading((prev)=>({...prev,create:false}));
    })
  }

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
        <h3>Upgrade Subscription</h3>
          <div onClick={hideModal}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
        {subscription && subscription.length>0 && subscription.map((item, index) => (
          <div className={styleModal["upgrade-section"]} key={index+1}>
             <input type="checkbox"  id={`list-${index}`} onChange={()=>changeSubscription(item.subscription_id)} checked={subscriptionId === item.subscription_id}/>
             <span>{item.subscription_name}</span>
          </div>
        ))}
           <div className={styleModal["modal-content"]}>
              <button className={styleModal["create-btn"]} onClick={handleChangeSubscription} type="button">
                {loading.create ? <BtnLoader/> : "Upgrade"}
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Upgrade;
