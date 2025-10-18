import React, { useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import ModalInput from "../../input/ModalInput";
import Subscription from "../../../services/Subscription";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";

const Addsubscriptions = ({ hideModel, setsubscription }) => {
  const [subscriptionData, setsubscriptionData] = useState({
    subscription_name: "",
    tokens_limit:null,
    embedding_tokens_limit:null,
    default:false
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setsubscriptionData({
      ...subscriptionData,
      [name]: name === "tokens_limit" && name === "embedding_tokens_limit" ? parseInt(value):value,
    });
  };

  const createsubscription = (e) => {
    e.preventDefault();

    // Check if any input field is empty
    if (
      !subscriptionData.subscription_name.trim() ||
      !subscriptionData.tokens_limit.trim() ||
      !subscriptionData.embedding_tokens_limit.trim()
    ) {
      toast("All fields are required.");
      return;
    }

    setLoading(true);
    Subscription.createsubscription(subscriptionData)
      .then((response) => {
        if (response.data.status === 200) {
          hideModel();
          setsubscription((prev) => [response.data.data, ...prev]);
        }
        setLoading(false);
        toast(response.data.msg);
      })
      .catch((error) => {
        toast(error.response.data.msg);
        setLoading(false);
      });
  };

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
          <h3>Subscription</h3>
          <div onClick={hideModel} style={{ cursor: "pointer" }}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          <form action="" className={styleModal["form-label"]} autoComplete="off">
            <ModalInput
              label="Subscription Name"
              type="text"
              name="subscription_name"
              placeholder="Subscription Name"
              onChange={handleChange}
              value={subscriptionData.subscription_name}
            />
            <ModalInput
              label="Token Limit"
              type="text"
              name="tokens_limit"
              placeholder="Token Limit"
              onChange={handleChange}
              value={subscriptionData.tokens_limit}
            />
            <ModalInput
              label="Embedding Token Limit"
              type="text"
              name="embedding_tokens_limit"
              placeholder="Embedding Token Limit"
              onChange={handleChange}
              value={subscriptionData.embedding_tokens_limit}
            />

            <div className={styleModal["modal-content"]}>
              <button
                className={styleModal["create-btn"]}
                type="submit"
                onClick={createsubscription}
              >
                {loading ? <BtnLoader/> : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Addsubscriptions;
