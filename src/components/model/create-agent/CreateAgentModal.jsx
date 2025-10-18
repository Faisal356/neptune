import React, { useContext, useEffect, useState } from "react";
import styles from "../../../app.module.css";
import styless from "../create-agent/create_agent_modal.module.css"
import { toast } from "react-toastify";
import ModalTextarea from "../../input/ModalTextarea";
import ModalInput from "../../input/ModalInput";
import ModalSelect from "../../input/ModalSelect";
import usePrompt from "../../../hooks/usePrompt";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import useSetting from "../../../hooks/useSetting";
import AgentService from "../../../services/AgentService";
import useOrganization from "../../../hooks/useOrganization";
import FileService from "../../../services/FileService";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../Loader/BtnLoader";
import UserContext from "../../../context/UserContext";
import OrganizationService from "../../../services/OrganizationService";
import { isAdminRole, isSuperRole } from "../../../libs/Role";

function CreateAgentModal({ hideModal, setAgents }) {
  const [loading, setLoading] = useState({
    get: false,
    create: false,
  });

  const [files, setfiles] = useState([]);

  const { settings } = useSetting(setLoading);

  const {organizations} = useOrganization(setLoading);

  const {user} = useContext(UserContext);

  const { prompts } = usePrompt(setLoading);

  const [agentData, setAgentData] = useState({
    agent_name: "",
    agent_description: "",
    organization_id:"",
    prompt_id: "",
    config_id: "",
    files: [],
  });

  useDisableDefaultSelectOption();

  const handleChange = (name, value) => {
    setAgentData({
      ...agentData,
      [name]: value,
    });
  };

  const handleFileCheckbox = (e) => {
    const { value } = e.target;
    setAgentData((prev) => ({
      ...prev,
      files: [...prev.files, value],
    }));
  };

  const createAgent = async (e) => {
    delete agentData.files;
    e.preventDefault();
    const allValues = Object.values(agentData).every((value) => value);
    if (!allValues) {
      toast("All fields are required");
      return;
    }
    setLoading((prev) => ({ ...prev, create: true }));
    AgentService.createAgent(agentData)
      .then((response) => {
        if (response.data.status === 200) {
          hideModal();
          setAgents((prev) => [response.data.data, ...prev]);
        }
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, create: false }));
      })
      .catch((error) => {
        toast(error.response.data.msg);
        setLoading((prev) => ({ ...prev, create: false }));
      });
  };

  useEffect(() => {
    const getUserAgentFiles = () => {
      FileService.getFiles()
        .then((response) => {
          if (response.data.status === 200) {
            setfiles(response.data.data);
          }
          setLoading(false);
        })
        .catch((error) => {
          setLoading(false);
        });
    };
    getUserAgentFiles();
  }, []);


  useEffect(() => {
    setAgentData((prev) => ({ ...prev, prompt_id: prompts[0]?.prompt_id, config_id: settings[0]?.config_id }))
  }, [prompts, settings])

  return (
    <div className={styles["model-wrapper"]}>
      <div className={styles["model-container"]}>
        <div className={styles["modal-tital"]}>
          <h3>Agent</h3>
          <div onClick={hideModal} style={{ cursor: "pointer" }}>
            <CrossIcon />
          </div>
        </div>
        <div className={styles["modal-section"]}>
          <form action="" className={styles["form-label"]} autoComplete="off">
            <ModalInput
              label="Agent Name"
              type="text"
              name="agent_name"
              placeholder="Agent Name"
              onChange={handleChange}
              value={agentData.agent_name}
            />
            <ModalTextarea
              label="Agent Description"
              type="text"
              name="agent_description"
              placeholder="Agent Description"
              onChange={handleChange}
              value={agentData.agent_description}
            />

            <ModalSelect label="Organization" onChange={handleChange} name="organization_id">
            <option value="-1">Please Select Organization</option>
                {isSuperRole && organizations.map((item,index)=>(
                  <option key={index+1} value={item?.organization_id}>{item?.organization_name}</option>
              ))}
              {isAdminRole && <option value={user.organization_id}>{user.organization_id}</option> }
            </ModalSelect>

            <ModalSelect
              name="prompt_id"
              label="Prompt"
              onChange={handleChange}
            >
              <option value="-1">Please Select Prompt</option>
              {prompts.map((item, index) => (
                <option key={index + 1} value={item.prompt_id}>
                  {item.name}
                </option>
              ))}
            </ModalSelect>
            <ModalSelect
              name="config_id"
              label="Setting"
              onChange={handleChange}
            >
              <option value="-1">Please Select Setting</option>
              {settings.map((item, index) => (
                <option key={index + 1} value={item.agent_setting_id}>
                  {item.name}
                </option>
              ))}
            </ModalSelect>
            {/* 
              <div className={styless.files}>
                <label>Select Files</label>
                {files?.length > 0 &&
                  files.map((item, index) => (
                    <div className={styless["file-list"]} key={index}>
                      <input
                        type="checkbox"
                        id={`list-${index}`}
                        value={item.file_id}
                        onChange={handleFileCheckbox}
                      />
                      <span htmlFor={`list-${index}`}>
                        {item.document_name.substring(0, 25)}
                      </span>
                      <span>{item.label_name}</span>
                      <span
                        style={{
                          backgroundColor: item.color,
                          width: "21px",
                          height: "10px",
                          borderRadius: "0px 23px 23px 0px",
                        }}
                      ></span>
                    </div>
                  ))}
              </div> */}

            <div className={styles["modal-content"]}>
              <button
                className={styles["create-btn"]}
                type="submit"
                onClick={createAgent}
              >
                {loading.create ? <BtnLoader /> : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateAgentModal;
