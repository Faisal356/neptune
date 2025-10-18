import React, { useEffect, useState } from "react";
import { BackArrow } from "../../assets/svgicons/svgicons";
import ModalInput from "../../components/input/ModalInput";
import styles from "../../app.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import OrganizationService from "../../services/OrganizationService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import BtnLoader from "../../components/Loader/BtnLoader";

const OrganizationDetail = () => {
  const [formData, setFormData] = useState({
    organization_name: "",
  });
  const [isShowModal, setIsShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [loading, setLoading] = useState({
    get:false,
    delete:false,
    update:false
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const organizationId = queryParams.get("id");
      const OrganizationResponse =
        await OrganizationService.getorganizationbyId(organizationId);

      if (OrganizationResponse.status === 200) {
        const { organization_name } = OrganizationResponse.data.data;
        setFormData({ organization_name });
      };
    } catch (error) {
    }
  };

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading((prev)=>({...prev,update:true}));
    try {
      const id = queryParams.get("id");
      if (!id) {
        return;
      }

      const response = await OrganizationService.updateOrganization(
        id,
        formData
      );

      console.log(response);

      if (response.data.status === 200) {
        setTimeout(()=>{
          navigate("/organizationmanagement");
        },response.data.status && 1000)
      } 
      toast(response.data.msg);
      setLoading((prev)=>({...prev,update:false}));
    } catch (error) {
      toast(error.response.data.msg);
      setLoading((prev)=>({...prev,update:true}));
    }
  };

  const handleDeleteConfirmation = async () => {
    setLoading((prev)=>({...prev,delete:true}));
    try {
      const id = queryParams.get("id");
      const response = await OrganizationService.deleteOrganization(id);
      if (response.status === 200) {
        setIsShowModal(false);
        setTimeout(()=>{
          navigate("/organizationmanagement");
        },response.data.status && 1000)
      } 
      toast(response.data.msg);
      setLoading((prev)=>({...prev,delete:false}));
    } catch (error) {
      toast(error.response.data.msg);
      setLoading((prev)=>({...prev,delete:true}));
    }
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className={styles["details-section"]}>
      {isShowModal && (
        createPortal(<DeleteModal
          onHide={() => setIsShowModal(false)}
          onDelete={handleDeleteConfirmation}
          loading={loading.delete}
          module="organization"
        />,document.body)
      )}

      <div className={styles.headings}>
        <div>
          <h1>
            <div onClick={() => navigate("/organizationmanagement")}>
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
            Organization
          </button>
        </div>
        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <div className={styles["form-label"]}>
              <label htmlFor="name">Name</label>
              <ModalInput
                type="text"
                name="organization_name"
                placeholder="Organization Name"
                value={formData.organization_name}
                onChange={handleChange}
                className="roledetail-inputs"
              />
            </div>

            <div className={styles["details-content"]}>
              <button className={styles["save-btn"]} onClick={handleSubmit}>
                {loading.update ? <BtnLoader/> : "Update"}
              </button>
            </div>
            <div className={styles["bottom-content"]}>
              <div>
                <h3>Delete Organization</h3>
                <p>Once confirmed, this operation can't be undone</p>
              </div>
              <div>
                <button onClick={() => setIsShowModal(true)}>
                  Remove This Organization
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer/>
    </div>
  );
};

export default OrganizationDetail;
