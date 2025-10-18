import React, { useEffect, useState } from "react";
import { BackArrow } from "../../assets/svgicons/svgicons";
import styles from "../../app.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import ModalTextarea from "../../components/input/ModalTextarea";
import ModalInput from "../../components/input/ModalInput";
import ModalSelect from "../../components/input/ModalSelect";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import usePrompt from "../../hooks/usePrompt";
import useSetting from "../../hooks/useSetting";
import FileImage from "../../assets/images/file-pdf.png";
import styless from "../../components/model/create-agent/create_agent_modal.module.css";
import { createPortal } from "react-dom";
import AgentService from "../../services/AgentService";
import useDisableDefaultSelectOption from "../../hooks/useDisableDefaultSelectOption";
import userImg from "../../assets/images/Mask group.png";
import chatBot from "../../assets/images/Group 87.png";
import NoLogs from "../../assets/images/text.png";
import NoChat from "../../assets/images/text-edit.png";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { BsDownload, BsTrash } from "react-icons/bs";
import usePagination from "../../hooks/usePagination";
import { TableFooter } from "@mui/material";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import BtnLoader from "../../components/Loader/BtnLoader";

const AgentDetail = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [isShowModal, setIsShowModal] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const agent_Id = new URLSearchParams(location.search).get("id");
  useDisableDefaultSelectOption();

  const [agentData, setAgentData] = useState({
    agent_name: "",
    agent_description: "",
    agent_tag: "default",
    prompt_id: "",
    config_id: "",
    files: [],
  });

  const [logs, setLogs] = useState([]);
  const [history, setHistory] = useState([]);

  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
    update: false,
    chatLoading: false,
  });

  const [changedFields, setChangedFields] = useState({});

  const { settings } = useSetting(setLoading);

  const [attachFiles, setAttachFiles] = useState([]);

  const { prompts } = usePrompt(setLoading);

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(logs, "", "logs");

  const fetchData = async () => {
    try {
      const agent_Id = new URLSearchParams(location.search).get("id");
      const response = await AgentService.getAgentbyId(agent_Id);
      if (response.data.status === 200) {
        const {
          agent_name,
          agent_description,
          files: fileListing,
          prompt_id,
          config_id,
          model,
        } = response.data.data;
        setAttachFiles(fileListing);
        setAgentData({
          agent_name,
          agent_description,
          prompt_id,
          config_id,
          files: fileListing?.map((item) => item.file_id),
        });
        setModel(model);
        setFiles(fileListing);
      }
    } catch (error) { }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // useEffect(() => {
  //   const logs = async () => {
  //     try {
  //       const response = await AgentService.AgentLogs(agent_Id, true);
  //       setLogs(response?.data?.data);
  //     } catch (error) {}
  //   };
  //   logs();
  // }, []);

  const handleChange = (name, value) => {
    setAgentData({
      ...agentData,
      [name]: value,
    });
    setChangedFields((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleFileCheckbox = (e) => {
    const { value, checked } = e.target;

    setBotData((prev) => {
      let updatedFiles;

      if (checked) {
        // Add the value to the files array if it's checked and not already present
        updatedFiles = prev?.files?.includes(value)
          ? prev?.files
          : [...prev?.files, value];
      } else {
        // Remove the value from the files array if it's unchecked
        updatedFiles = prev?.files?.filter((fileId) => fileId !== value);
      }

      return {
        ...prev,
        files: updatedFiles,
      };
    });
  };

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const navigateBack = () => {
    navigate("/agents");
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading((prev) => ({ ...prev, update: true }));
    try {
      const payload = Object.keys(changedFields).reduce((acc, key) => {
        acc[key] = agentData[key];
        return acc;
      }, {});

      const id = new URLSearchParams(location.search).get("id");
      const response = await AgentService.updateAgent(id, payload);
      if (response.status === 200) {
        setTimeout(() => {
          navigate("/agents");
        }, response.data.status && 3000);
      }
      toast(response.data.msg);
      setLoading((prev) => ({ ...prev, update: false }));
    } catch (error) {
      toast(error?.response?.data.msg);
      setLoading((prev) => ({ ...prev, update: false }));
    }
  };

  const handleLogChange = async (e) => {
    setLoading((prev) => ({ ...prev, chatLoading: true }));
    try {
      const response = await AgentService.AgentLogs(agent_Id, e.target.checked);
      if (response.data.status === 200) {
        if (e.target.checked === true) {
          toast(response.data.msg);
        }
        setHistory(response.data.data.map((item) => item.history));
      }
      setLoading((prev) => ({ ...prev, chatLoading: false }));
    } catch (error) {
      toast(error?.response?.data?.msg);
      setLoading((prev) => ({ ...prev, chatLoading: false }));
    }
  };

  // useEffect(() => {
  //   const getUserAgentFiles = async () => {
  //     try {
  //       const response = await AgentService.getUserFilesForAgent();
  //       if (response.data.status === 200) {
  //         setFiles((prev) => {
  //           const prevSet = new Set(prev?.map((item) => item.file_id));

  //           const uniqueItems = response.data?.data?.filter(
  //             (item) => !prevSet.has(item?.file_id)
  //           );

  //           if (uniqueItems?.length > 0) {
  //             return [...prev, ...uniqueItems];
  //           }
  //         });
  //       }
  //     } catch (error) {}
  //   };
  //   getUserAgentFiles();
  // }, [agentData.files?.length > 0]);

  const handleDeleteConfirmation = (id) => {
    setLoading((prev) => ({ ...prev, delete: true }));
    AgentService.deleteAgent(id)
      .then((response) => {
        if (response.data.status === 200) {
          setIsShowModal(false);
          setTimeout(() => {
            navigate("/agents");
          }, response.data.status && 3000);
        }
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      })
      .catch((error) => {
        toast(error?.response?.data.msg);
        setLoading((prev) => ({ ...prev, delete: false }));
      });
  };

  // const deleteLogs = () => {
  //   setLoading((prev) => ({ ...prev, chatDelete: true }));
  //   AgentService.deleteLogs(agent_Id)
  //     .then((response) => {
  //       if (response.data.status === 200) {
  //         setLogs([]);
  //       }
  //       toast(response.data.msg);
  //       setLoading((prev) => ({ ...prev, chatDelete: false }));
  //     })
  //     .catch((error) => {
  //       toast(error.message);
  //       setLoading((prev) => ({ ...prev, chatDelete: false }));
  //     });
  // };

  // function formatDateTime(date) {
  //   const now = new Date(date);

  //   let hours = now.getHours();
  //   const minutes = now.getMinutes();

  //   const ampm = hours >= 12 ? "pm" : "am";

  //   hours = hours % 12;
  //   hours = hours ? hours : 12;

  //   const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;

  //   const day = now.getDate();
  //   const month = now.getMonth() + 1;
  //   const year = now.getFullYear();

  //   const formattedDateTime = `${hours}:${formattedMinutes} ${ampm} - ${month}/${day}/${year}`;

  //   return formattedDateTime;
  // }

  return (
    <div className={styles["details-section"]}>
      {isShowModal &&
        createPortal(
          <DeleteModal
            onHide={() => setIsShowModal(false)}
            onDelete={() => handleDeleteConfirmation(agent_Id)}
            loading={loading.delete}
            module="agent"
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className={styles["top-buttons"]}>
            <button
              className={activeTab === 1 ? styles["active-top-button"] : ""}
              onClick={() => activateTabs(1)}
            >
              Agent
            </button>
            {/* <button
              className={activeTab === 2 ? styles["active-top-button"] : ""}
              onClick={() => activateTabs(2)}
            >
              Files
            </button>
            <button
              className={activeTab === 3 ? styles["active-top-button"] : ""}
              onClick={() => activateTabs(3)}
            >
              Logs
            </button> */}
          </div>
          {activeTab === 3 && (
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "10px"
              }}
            >
              <h3>Logs</h3>
              <label class={styles.switch}>
                <input
                  type="checkbox"
                  onChange={handleLogChange}
                  disabled={logs.length === 0}
                />
                <span class={`${styles.slider} ${styles.round}`}></span>
              </label>
            </div>
          )}
        </div>

        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <div className={styles["form-label"]}>
              <label>Agent Name</label>
              <ModalInput
                type="text"
                name="agent_name"
                placeholder="Agent Name"
                onChange={handleChange}
                value={agentData.agent_name}
              />
              <label>Agent Description</label>
              <ModalTextarea
                type="text"
                name="agent_description"
                placeholder="Agent Description"
                onChange={handleChange}
                value={agentData.agent_description}
              />
              <label>Prompt</label>
              <ModalSelect
                name="prompt_id"
                onChange={handleChange}
                value={agentData.prompt_id}
              >
                <option value="-1">Please Select Prompt</option>
                {prompts?.map((item, index) => (
                  <option key={index + 1} value={item.prompt_id}>
                    {item.name}
                  </option>
                ))}
              </ModalSelect>

              <label>Setting</label>
              <ModalSelect
                name="config_id"
                onChange={handleChange}
                value={agentData.config_id}
              >
                <option value="-1">Please Select Setting</option>
                {settings?.map((item, index) => (
                  <option key={index + 1} value={item.agent_setting_id}>
                    {item.name}
                  </option>
                ))}
              </ModalSelect>

              {/* <div className={styless.files}>
                <label>Select Files</label>
                {files?.length > 0 &&
                  files?.map((item, index) => (
                    <div className={styless["file-list"]} key={index}>
                      <input
                        type="checkbox"
                        id={`list-${index}`}
                        value={item.file_id}
                        onChange={handleFileCheckbox}
                        checked={agentData.files.includes(item.file_id)}
                      />
                      <label htmlFor={`list-${index}`}>
                        {item.file_name?.substring(0, 25)}
                      </label>
                      <span>{item.label}</span>
                      <span
                        style={{
                          backgroundColor: item.color,
                          width: "21px",
                          height: "10px",
                          borderRadius: "0px 23px 23px 0px",
                          display: "inline-block",
                        }}
                      ></span>
                    </div>
                  ))}
              </div> */}
            </div>

            <div className={styles["details-content"]}>
              <button className={styles["save-btn"]} onClick={handleSubmit}>
                {loading.update ? <BtnLoader /> : "Update"}
              </button>
            </div>
            <div className={styles["bottom-content"]}>
              <div>
                <h3>Delete Agent</h3>
                <p>Once confirmed, this operation can't be undone</p>
              </div>
              <div>
                <button onClick={() => _handleModal(true)}>
                  Remove This Agent
                </button>
              </div>
            </div>
          </div>
        )}
        {/* {activeTab === 2 && (
          <div className={styles["details-container"]}>
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Name</th>
                  <th>Collection</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {attachFiles &&
                  attachFiles?.length > 0 &&
                  attachFiles?.map((item, index) => (
                    <tr key={item.file_id}>
                      <td>{index + 1}</td>
                      <td
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <img src={FileImage} />
                        {item?.file_name}
                      </td>
                      <td>
                        <div
                          style={{
                            backgroundColor: item.color,
                            width: "21px",
                            height: "10px",
                            borderRadius: "0px 23px 23px 0px",
                            display: "inline-block",
                            marginRight: "10px",
                          }}
                        ></div>
                        {item?.label}
                      </td>
                      <td>
                        {" "}
                        {(isAdminRole || isSuperRole) && (
                          <div className={styles.fileTableIcon}>
                            <BsDownload
                              onClick={() =>
                                handleDownalod(item?.file_id, item?.file_name)
                              }
                            />
                            <BsTrash
                              onClick={() => handleDeleteModal(item?.file_id)}
                            />
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )} */}
        {/* {activeTab === 3 && (
          <>
            <div className={styles["details-table-logs"]}>
            <div className={styles['table-bg']} style={{margin:"0 20px"}}>
              <table>
                <thead>
                  <tr>
                    <th>Sno</th>
                    <th>User</th>
                    <th>Last Integration</th>
                  </tr>
                </thead>
                <tbody>
                  {logs && logs?.length > 0 ? (
                    logs?.map((item, index) => (
                      <tr key={index + 1}>
                        <td>{index + 1}</td>
                        <td>{item.username}</td>
                        <td>{formatDateTime(item.created)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            flexDirection: "column",
                            alignItems: "center",
                            height: "400px",
                          }}
                        >
                          <img src={NoLogs} />
                        </div>{" "}
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  {logs?.length > 0 && (
                    <tr>
                      <th colSpan="4">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            padding: "30px",
                          }}
                        >
                          <button
                            onClick={deleteLogs}
                            className={styles["log-btn"]}
                          >
                            {!loading.chatDelete ? "Delete Logs" : <BtnLoader color="#000"/>}
                          </button>
                        </div>
                      </th>
                    </tr>
                  )}
                </tfoot>
              </table>
              </div>
              <div className={styles.logshistory}>
                {!loading.chatLoading &&
                  history[0]?.length > 0 &&
                  history[0]?.map((item, index) => (
                    <div className={styles.loglist} key={index + 1}>
                      <div className={styles.logUser}>
                        <div>
                          <img src={userImg} />
                          <p style={{ margin: 0 }}>{item.username}</p>
                        </div>
                        <p>{item.query}</p>
                      </div>
                      <div className={styles.logChat}>
                        <img src={chatBot} />
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  ))}
                {loading.chatLoading && (
                  <div className={styles.loglist}>
                    <div className={styles.logListplaceholder}></div>
                    <div className={styles.logChatPlaceholder}></div>
                    <div className={styles.logListplaceholder}></div>
                    <div className={styles.logChatPlaceholder}></div>
                  </div>
                )}
                {!loading.chatLoading && history?.length === 0 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      flexDirection: "column",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <img
                      src={NoChat}
                      style={{ width: "80px", height: "80px" }}
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )} */}
      </div>
      <TableFooter
        currentPage={currentPage}
        totalPages={Math.ceil(totalItems / itemsPerPage)}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        setCurrentPage={setCurrentPage}
        setItemsPerPage={setItemsPerPage}
      />
      <ToastContainer />
    </div>
  );
};

export default AgentDetail;
