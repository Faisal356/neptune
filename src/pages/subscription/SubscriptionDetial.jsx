import React, { useEffect, useState } from "react";
import { BackArrow } from "../../assets/svgicons/svgicons";
import styles from "../../app.module.css";
import ModalInput from "../../components/input/ModalInput";
import { useLocation, useNavigate } from "react-router-dom";
import Subscription from "../../services/Subscription";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import BtnLoader from "../../components/Loader/BtnLoader";

const SubscriptionDetial = () => {
  const [formData, setFormData] = useState({
    subscription_name: "",
    tokens: null,
    embedding_tokens: null
  });
  const [changedFields, setChangedFields] = useState({});
  const [isShowModal, setIsShowModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(1);
  const [loading, setLoading] = useState({
    get: false,
    delete: false,
    update: false
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const subscriptionId = new URLSearchParams(location.search).get("id");
      const response = await Subscription.getSubscriptionbyId(subscriptionId);
      if (response.status === 200) {
        const { subscription_name, tokens, embedding_tokens } =
          response.data.data;
        setFormData({
          subscription_name,
          tokens,
          embedding_tokens
        });
      }
    } catch (error) {
    }
  };

  const handleChange = (name, value) => {

    setFormData({
      ...formData,
      [name]: name === "tokens" && name === "embedding_tokens" ? parseInt(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, update: true }));
    try {
      const subscriptionId = new URLSearchParams(location.search).get("id");
      const response = await Subscription.updatesubscription(
        formData,
        subscriptionId
      );
      if (response.status === 200) {
        setTimeout(() => {
          navigate("/subscription");
        }, response.data.status && 1000)
        setLoading(prev => ({ ...prev, update: false }));
      }
      toast(response.data.msg);
    } catch (error) {
      toast(error.response.data.msg);
      setLoading(prev => ({ ...prev, update: false }));
    }
  };

  const handleDeleteConfirmation = async () => {
    setLoading(prev => ({ ...prev, delete: true }));
    try {
      const subscriptionId = new URLSearchParams(location.search).get("id");
      const response = await Subscription.deletesubscription(subscriptionId);
      if (response.status === 200) {
        setIsShowModal(false);
        setTimeout(() => {
          navigate("/subscription");
        }, response.data.status && 1000)
      }
      toast(response.data.msg);
      setLoading(prev => ({ ...prev, delete: false }));
    } catch (error) {
      toast(error.response.data.msg);
      setLoading(prev => ({ ...prev, delete: false }));
    }
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };


  return (
    <div className={styles["details-section"]}>
      {isShowModal && (
        createPortal(<DeleteModal
          onHide={() => { setIsShowModal(false) }}
          onDelete={handleDeleteConfirmation}
          loading={loading.delete}
          module="subscription"
        />, document.body)
      )}
      <div className={styles.headings}>
        <div>
          <h1>
            {" "}
            <div onClick={() => navigate("/subscription")}>
              <BackArrow />
            </div>
            Back
          </h1>
        </div>
      </div>
      <div className={styles["details-table"]}>
        <div className={styles["top-buttons"]}>
          <button
            className={activeTab === 1 ? styles["active-top-button"] : ""}
            onClick={() => activateTabs(1)}
          >
            Subscription
          </button>
        </div>
        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <form onSubmit={handleSubmit}>
              <div className={styles["form-label"]}>
                <label htmlFor="name">Subscription Name</label>
                <ModalInput
                  type="text"
                  name="subscription_name"
                  placeholder="Subscription Name"
                  value={formData.subscription_name}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["form-label"]}>
                <label htmlFor="name">Token Limit</label>
                <ModalInput
                  type="text"
                  name="tokens"
                  placeholder="Token Limit"
                  value={formData.tokens}
                  onChange={handleChange}
                />
              </div>

              <div className={styles["form-label"]}>
                <label htmlFor="name">Embedding Token Limit</label>
                <ModalInput
                  type="text"
                  name="embedding_tokens"
                  placeholder="Embedding Token Limit"
                  value={formData.embedding_tokens}
                  onChange={handleChange}
                />
              </div>

              <div className={styles["details-content"]}>
                <button className={styles["save-btn"]} type="submit">
                  {loading.update ? <BtnLoader /> : "Update"}
                </button>
              </div>
              <div className={styles["bottom-content"]}>
                <div>
                  <h3>Delete Subscription</h3>
                  <p>Once confirmed, this operation can't be undone</p>
                </div>
                <div>
                  <button type="button" onClick={() => setIsShowModal(true)}>
                    Remove This Subscription
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default SubscriptionDetial;
