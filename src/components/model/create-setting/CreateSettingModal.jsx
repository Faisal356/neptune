import React, { useContext, useEffect, useState } from "react";
import styleModal from "../../../app.module.css";
import styleSetting from "../../../pages/configurations/configuration.module.css";
import { toast } from "react-toastify";
import ModalTextarea from "../../input/ModalTextarea";
import ModalInput from "../../input/ModalInput";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import { FaTemperatureFull } from "react-icons/fa6";
import { IoStatsChartSharp } from "react-icons/io5";
import { LuSkull } from "react-icons/lu";
import SettingService from "../../../services/SettingService";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../Loader/BtnLoader";
import AgentService from "../../../services/AgentService";
import { isAdminRole, isSuperRole } from "../../../libs/Role";
import UserContext from "../../../context/UserContext";
import useOrganization from "../../../hooks/useOrganization";
import ModalSelect from "../../input/ModalSelect";

function CreateSettingModal({ hideModal, setSettings }) {
  const [loading, setLoading] = useState({
    get: false,
    create: false,
  });

  useDisableDefaultSelectOption();

  const {user} = useContext(UserContext);

  const [settingData, setSettingData] = useState({
    name: "",
    description: "",
    organization_id:"",
    temperature: 0.00,
    token_size: 0.00,
    platform:"azure",
    model_name: ""
  });

  const {organizations} = useOrganization(setLoading);

  const [platforms, setPlatforms] = useState([]);

  // const handlePlatform = (e) => {
  //   console.log(e.target?.value);
  //   setSettingData((prev) => ({
  //     ...prev,
  //     platform: e.target?.value
  //   }));
  // };

  const handleChange = (name, value) => {
    setSettingData({
      ...settingData,
      [name]: value,
    });
  };

  const handleChangeModel = (e) => {
    setSettingData((prev) => ({
      ...prev,
      model_name: e.target.value,
    }));
  };

  const handleTemperatureChange = (e) => {
    setSettingData((prev) => ({
      ...prev,
      temperature: parseFloat(e.target.value).toFixed(2),
    }));
  };

  const handleTokenChange = (e) => {
    setSettingData((prev) => ({
      ...prev,
      token_size: parseFloat(e.target.value).toFixed(2),
    }));
  };

  const createSetting = async (e) => {
    e.preventDefault();
    const allValues = Object.values(settingData).filter((item)=>item !== 0.00).every((value)=>value);
    if (!allValues) {
      toast("All fields are required");
      return;
    }
    setLoading((prev) => ({ ...prev, create: true }));
    SettingService.createSetting(settingData)
      .then((response) => {
        if (response.data.status === 200) {
          hideModal();
          setSettings((prev) => [response.data.data, ...prev]);
          setSettingData({});
        }
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, create: false }));
      })
      .catch((error) => {
        toast(error.response?.data.msg);
        setLoading((prev) => ({ ...prev, create: false }));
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
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
          <h4>Setting</h4>
          <div onClick={hideModal} style={{ cursor: "pointer" }}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          <form action="" className={styleModal["form-label"]} autoComplete="off">
            <ModalInput
              label="Name"
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              value={settingData.name}
            />
            <ModalTextarea
              label="Description"
              type="text"
              name="description"
              placeholder="Description"
              onChange={handleChange}
              value={settingData.description}
            />

            <ModalSelect label="Organization" onChange={handleChange} name="organization_id">
            <option value="-1">Please Select Organization</option>
                {isSuperRole && organizations.map((item,index)=>(
                  <option key={index+1} value={item?.organization_id}>{item?.organization_name}</option>
              ))}
              {isAdminRole && <option value={user.organization_id}>{user.organization_id}</option> }
            </ModalSelect> 

              <ModalSelect label="platform" onChange={handleChange} name="platform" value={settingData.platform}>
                <option value="-1">Please Select Platform</option>
                <option value="azure">Azure</option>
                <option value="openai">OpenAI</option>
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
                  <span className={styleSetting["temperature"]}>
                    Temperature <FaTemperatureFull />
                  </span>
                  <div className={styleSetting["temperature-value"]}>
                    <span>{settingData.temperature}</span>
                  </div>
                  <div className={styleSetting.range}>
                    <input
                      type="range"
                      step={0.1}
                      min={0.0}
                      max={1.0}
                      name="temperature"
                      value={settingData?.temperature}
                      onChange={handleTemperatureChange}
                    />
                  </div>
                  <div className={styleSetting["temperature-output"]}>
                    <span>0.00</span>
                    <span>1.00</span>
                  </div>
                </div>
                <div className={styleSetting["token-section"]}>
                  <span className={styleSetting.token}>
                    Token Size <IoStatsChartSharp />
                  </span>
                  <div className={styleSetting["token-value"]}>
                    <span>{settingData?.token_size}</span>
                  </div>
                  <div className={styleSetting.range}>
                    <input
                      type="range"
                      step={10.0}
                      min={0.0}
                      max={1000.0}
                      name="token_size"
                      value={settingData?.token_size}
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
            <div style={{ marginTop: "15px" }}>
              <button
                className={styleModal["create-btn"]}
                type="submit"
                onClick={createSetting}
              >
                {loading.create ? <BtnLoader/> : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateSettingModal;
