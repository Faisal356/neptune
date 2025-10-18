import React, { useEffect, useState } from "react";
import { BackArrow } from "../../assets/svgicons/svgicons";
import styles from "../../app.module.css";
import styleSetting from "../../pages/configurations/configuration.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import ModalTextarea from "../../components/input/ModalTextarea";
import ModalInput from "../../components/input/ModalInput";
import ModalSelect from "../../components/input/ModalSelect";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import SettingService from "../../services/SettingService";
import { LuSkull } from "react-icons/lu";
import { FaTemperatureFull } from "react-icons/fa6";
import { IoStatsChartSharp } from "react-icons/io5";
import { createPortal } from "react-dom";
import useDisableDefaultSelectOption from "../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../components/Loader/BtnLoader";
import AgentService from "../../services/AgentService";

const SettingtDetail = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [isShowModal, setIsShowModal] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const setting_Id = new URLSearchParams(location.search).get("id");
  const [platforms, setPlatforms] = useState([]);
  useDisableDefaultSelectOption();

  const [settingData, setSettingData] = useState({
    name: "",
    description: "",
    tag: "",
    temperature: 0.0,
    token_size: 0.0,
    model_name: "",
    platform: "",
  });

  settingData.temperature === null && delete settingData.temperature;
  settingData.token_size === null && delete settingData.token_size;

  const [changedFields, setChangedFields] = useState({});

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
    update: false,
  });

  const fetchData = async () => {
    try {
      const setting_Id = new URLSearchParams(location.search).get("id");
      const response = await SettingService.getSettingbyId(setting_Id);
      if (response.status === 200) {
        const {
          name,
          description,
          tag,
          temperature,
          token_size,
          model,
          platform,
        } = response.data.data;
        setSettingData({
          name,
          description,
          tag,
          temperature,
          token_size,
          platform,
          model_name: model,
        });
      }
    } catch (error) { }
  };

  useEffect(() => {
    fetchData();
  }, []);


  const handleChange = (name, value) => {
    setSettingData({
      ...settingData,
      [name]: value,
    });
    setChangedFields((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleTemperatureChange = (e) => {
    setSettingData((prev) => ({
      ...prev,
      temperature: parseFloat(e.target.value).toFixed(2),
    }));
    setChangedFields((prev) => ({
      temperature: parseFloat(e.target.value).toFixed(2),
    }));
  };

  const handleChangeModel = (e) => {
    setSettingData((prev) => ({
      ...prev,
      model_name: e.target.value,
    }));
    setChangedFields((prev) => ({
      ...prev,
      model_name: e.target.value,
    }));
  };

  const handleTokenChange = (e) => {
    setSettingData((prev) => ({
      ...prev,
      token_size: parseFloat(e.target.value).toFixed(2),
    }));
    setChangedFields((prev) => ({
      ...prev,
      token_size: parseFloat(e.target.value).toFixed(2),
    }));
  };

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const navigateBack = () => {
    navigate("/settings");
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading((prev) => ({ ...prev, update: true }));
    try {
      const payload = Object.keys(changedFields).reduce((acc, key) => {
        acc[key] = settingData[key];
        return acc;
      }, {});
      const id = new URLSearchParams(location.search).get("id");
      const response = await SettingService.updateSetting(id, payload);
      if (response.status === 200) {
        setTimeout(() => {
          navigate("/settings");
        }, response.data.status && 1000)
        setLoading(false);
      }
      toast(response.data.msg);
      setLoading((prev) => ({ ...prev, update: false }));
    } catch (error) {
      toast(error?.response?.data.msg);
      setLoading((prev) => ({ ...prev, update: false }));
    }
  };

  const handleDeleteConfirmation = (id) => {
    setLoading((prev) => ({ ...prev, delete: true }));
    SettingService.deleteSetting(id)
      .then((response) => {
        if (response.data.status === 200) {
          setIsShowModal(false);
          setTimeout(() => {
            navigate("/settings");
          }, response.data.status && 1000)
        }
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      })
      .catch((error) => {
        toast(error?.response?.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      });
  };

  useEffect(()=>{
    AgentService.getUserAgents(settingData?.platform)
      .then((response) => {
        if (response.data.status === 200) {
          setPlatforms(response.data.data);
          setSettingData((prev)=>({...prev,model_name:response.data.data.map((item)=>item[0]) || []}))
        }
      })
      .catch((error) => {});
  },[settingData.platform])

  return (
    <div className={styles["details-section"]}>
      {isShowModal &&
        createPortal(
          <DeleteModal
            onHide={() => setIsShowModal(false)}
            onDelete={() => handleDeleteConfirmation(setting_Id)}
            loading={loading.delete}
            module="setting"
          />,
          document.body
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
            Setting
          </button>
        </div>

        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <div className={styles["form-label"]}>
              <label>Name</label>
              <ModalInput
                type="text"
                name="name"
                placeholder="Name"
                onChange={handleChange}
                value={settingData.name}
              />
              <label>Description</label>
              <ModalTextarea
                name="description"
                placeholder="Description"
                onChange={handleChange}
                value={settingData.description}
              />

                <ModalSelect label="platform" onChange={handleChange} name="platform">
                <option value="-1">Please Select Platform</option>
                <option value="azure" selected={settingData.platform === "AZURE" && "selected"}>Azure</option>
                <option value="openai" selected={settingData.platform === "OPENAI" && "selected"}>OpenAI</option>
              </ModalSelect>


              <div className={styleSetting["model-select"]}>
              <span className={styleSetting["model-head"]}>
                Model <LuSkull />
              </span>
              <select onChange={handleChangeModel} name="model_name" value={settingData.model_name}>
                <option value="-1"></option>
                {platforms.map((item,index) => <option key={index+1} value={item}>{item}</option>)}
              </select>
            </div>

              {settingData?.platform === "openai" && (
                <>
                  <div className={styleSetting["temperature-section"]}>
                    <div className={styleSetting["temperature"]}>
                      <div>
                        <span>Temperature</span> <FaTemperatureFull />
                      </div>
                      <span>{settingData.temperature}</span>
                    </div>
                    <div className={styleSetting.range}>
                      <input
                        type="range"
                        step={0.1}
                        min={0.0}
                        max={1.0}
                        name="temperature"
                        value={settingData.temperature}
                        onChange={handleTemperatureChange}
                      />
                    </div>
                    <div className={styleSetting["temperature-output"]}>
                      <span>0.00</span>
                      <span>1.00</span>
                    </div>
                  </div>
                  <div className={styleSetting["token-section"]}>
                    <div className={styleSetting.token}>
                      <div>
                        <span>Token Size</span> <IoStatsChartSharp />
                      </div>
                      <span>{settingData.token_size}</span>
                    </div>
                    <div className={styleSetting.range}>
                      <input
                        type="range"
                        step={10.0}
                        min={0.0}
                        max={1000.0}
                        name="token_size"
                        value={settingData.token_size}
                        onChange={handleTokenChange}
                      />
                    </div>
                    <div className={styleSetting["token-output"]}>
                      <span>0.00</span>
                      <span>1000.00</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className={styles["details-content"]}>
              <button className={styles["save-btn"]} onClick={handleSubmit}>
                {loading.update ? <BtnLoader /> : "Update"}
              </button>
            </div>
            <div className={styles["bottom-content"]}>
              <div>
                <h3>Delete Setting</h3>
                <p>Once confirmed, this operation can't be undone</p>
              </div>
              <div>
                <button onClick={() => _handleModal(true)}>
                  Remove This Setting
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

export default SettingtDetail;
