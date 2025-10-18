import React, { useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import ModalInput from "../../input/ModalInput";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";
import Subscription from "../../../services/Subscription";

const Renew = ({hideModal,setlectedData,setSelectedData,setUsers,users}) => {
  const [loading, setLoading] = useState(false);

  const [formData,setFormData] = useState({
    used_tokens: setlectedData?.used_tokens,
    used_embedding_tokens:setlectedData?.used_embedding_tokens
  })

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRenewChange = () => {
    setLoading(true);
    Subscription.renewSubscription(setSelectedData.user_id,formData)
    .then((response) => {
      if (response.data.status === 200) {
        hideModal();
        setsetlectedData(response.data.data);
        const findIndex = users.findIndex(item => item.username === response.data.data.username);
        console.log(findIndex);
        if (findIndex !== -1) {
          const updatedUsers = [...users];
          updatedUsers.splice(findIndex, 1,response.data.data);
          setUsers(updatedUsers);
        }
      }
      toast(response.data.msg);
      setLoading(false);
    })
    .catch((error) => {
      toast(error.response.data.msg);
      setLoading(false);
    })
  }

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
        <h3>Renew Package</h3>
          <div onClick={hideModal}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
        <form action="" className={styleModal["form-label"]} autoComplete="off">
            <ModalInput
              label="Used Token"
              type="text"
              name="used_tokens"
              placeholder="Used Token"
              onChange={handleChange}
              value={formData?.used_tokens}
            />
            <ModalInput
              label="Used Embedding Token"
              type="text"
              name="used_embedding_tokens"
              placeholder="Used Embedding Token"
              onChange={handleChange}
              value={formData?.used_embedding_tokens}
            />

            <div className={styleModal["modal-content"]}>
              <button
                className={styleModal["create-btn"]}
                type="button"
                onClick={handleRenewChange}
              >
                {loading ? <BtnLoader/> : "Update"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Renew;
