import React, { useEffect, useState } from "react";
import { BackArrow } from "../../assets/svgicons/svgicons";
import ModalInput from "../../components/input/ModalInput";
import styles from "../../app.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import PromptsService from "../../services/PromptsService";
import ModalTextarea from "../../components/input/ModalTextarea";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import BtnLoader from "../../components/Loader/BtnLoader";

const PromptDetail = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [isShowModal, setIsShowModal] = useState(false);
  const [loading, setLoading] = useState({
    get: false,
    delete: false,
    update: false
  });
  const location = useLocation();
  const navigate = useNavigate();
  const prompt_Id = new URLSearchParams(location.search).get("id");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    prompt_text: "",
  });


  const [changedFields, setChangedFields] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const prompt_Id = new URLSearchParams(location.search).get("id");
      const response = await PromptsService.getPromptbyId(prompt_Id);
      if (response.status === 200) {
        const { prompt_text, name, description } = response.data.data;
        setFormData({
          prompt_text,
          name,
          description,
        });
      }
    } catch (error) {
    }
  };

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    setChangedFields((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const navigateBack = () => {
    navigate("/prompts");
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };

  const handleSubmit = async (e) => {
    setLoading((prev) => ({ ...prev, update: true }));
    e.preventDefault();
    try {
      const payload = Object.keys(changedFields).reduce((acc, key) => {
        acc[key] = formData[key];
        return acc;
      }, {});

      const id = new URLSearchParams(location.search).get("id");
      const response = await PromptsService.updatePrompt(id, payload);
      if (response.status === 200) {
        setTimeout(() => {
          navigate("/prompts");
        }, response.data.status && 1000)
        setLoading(false);
      }
      toast(response.data.msg);
      setLoading(prev => ({ ...prev, update: false }));
    } catch (error) {
      toast(error?.response?.data.msg);
      setLoading(prev => ({ ...prev, update: false }));
    }
  };

  const handleDeleteConfirmation = (id) => {
    setLoading(prev => ({ ...prev, delete: true }));
    PromptsService.deletePrompt(id)
      .then((response) => {
        if (response.data.status === 200) {
          setIsShowModal(false);
          setTimeout(() => {
            navigate("/prompts");
          }, response.data.status && 1000)
        }
        setLoading(prev => ({ ...prev, delete: false }));
        toast(response.data.msg);
      })
      .catch((error) => {
        toast(error?.response?.data.msg);
        setLoading(prev => ({ ...prev, delete: false }));
      });
  };

  return (
    <div className={styles["details-section"]}>
      {isShowModal && (
        createPortal(<DeleteModal
          onHide={() => setIsShowModal(false)}
          onDelete={() => handleDeleteConfirmation(prompt_Id)}
          loading={loading.delete}
          module="prompt"
        />, document.body)
      )}
      <div className={styles.headings}>
        <div>
          <h1>
            {" "}
            <div onClick={navigateBack}>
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
            Prompt
          </button>
        </div>

        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <div className={styles["form-label"]}>
              <label>Prompt Name</label>
              <ModalInput
                type="text"
                name="name"
                placeholder="Prompt Name"
                value={formData.name}
                onChange={handleChange}
                className="roledetail-inputs"
              />
              <label>Prompt Text</label>
              <ModalInput
                type="text"
                name="prompt_text"
                placeholder="Prompt Text"
                value={formData.prompt_text}
                onChange={handleChange}
                className="roledetail-inputs"
              />
              <label>Prompt Description</label>
              <ModalTextarea
                type="text"
                name="description"
                placeholder="Prompt Description"
                value={formData.description}
                onChange={handleChange}
                className="roledetail-inputs"
              />
            </div>

            <div className={styles["details-content"]}>
              <button className={styles["save-btn"]} onClick={handleSubmit}>
                {loading.update ? <BtnLoader /> : "Update"}
              </button>
            </div>
            <div className={styles["bottom-content"]}>
              <div>
                <h3>Delete Prompts</h3>
                <p>Once confirmed, this operation can't be undone</p>
              </div>
              <div>
                <button onClick={() => _handleModal(true)}>
                  Remove This Prompt
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default PromptDetail;
