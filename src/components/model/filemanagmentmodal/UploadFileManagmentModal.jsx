import React, { useContext, useEffect, useState } from "react";
import styles from "./upload_filemanagment_modal.module.css";
import styleModal from "../../../app.module.css";
import { FaRegFilePdf } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { RiDeleteBin5Line } from "react-icons/ri";
import { BoxIcon } from "../../../assets/svgicons/svgicons";
import FileService from "../../../services/FileService";
import { toast } from "react-toastify";
import CollectionContext from "../../../context/Config/CollectionContext";
import { BsTrash } from "react-icons/bs";
import FileImage from "../../../assets/images/file-pdf.png";
import BtnLoader from "../../Loader/BtnLoader";

function UploadFileManagmentModal({ hideModal, openCreateModal}) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedLabels, setSelectedLabels] = useState([]);
  const { state } = useContext(CollectionContext);
  const [labels, setLabels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingFile, setLoadingFile] = useState(false);
  const [labelChecked, setLabelChecked] = useState({});
  const [fileError, setFileError] = useState("");

  // Handling file selection change
  const handleFileChange = (e) => {
    e.preventDefault();
    const files = Array.from(e.target.files);
    fileVaidationofSizeandType(files);
  }

  // Handling drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    fileVaidationofSizeandType(files);
  };

  const fileVaidationofSizeandType = (files) => {
    const nonPdfFiles = files.some((file) => file.type !== "application/pdf");
    const fileSize = files.some((file) => file.size > 200 * 1024 * 1024); // 200MB size limit

    if (nonPdfFiles) {
      toast("Only PDF files are allowed.");
      setSelectedFiles(files);
      setFileError("Only PDF files are allowed.");
    } else if (fileSize) {
      toast("File size exceeded. Only files under 200MB are allowed.");
      setSelectedFiles([]);
      setFileError("File size exceeded. Only files under 200MB are allowed.");
    } else {
      setSelectedFiles(files);
      setFileError("");
    }
  };

  // Upload files with selected labels
  const uploadFiles = (e) => {
    e.preventDefault();
    setLoadingFile(true);

    const formData = new FormData();
    selectedFiles.forEach(file => formData.append("files", file)); // Append all files
    selectedLabels.forEach(label => formData.append("labels", label)); // Append all labels

    FileService.uploadFile(formData)
      .then((response) => {
        if (response.data.status === 200) {
          hideModal();  
        }
        if (response.data.status === 409) {
          setLoadingFile(false);
        }
        toast(response.data.msg);
        setLoadingFile(false);
      })
      .catch((error) => {
        toast(error?.response?.data.msg);
        setLoadingFile(false);
      });
  };

  // Remove file from selectedFiles
  const fileRemove = (itemId) => {
    const updatedFiles = selectedFiles.filter(item => item.name !== itemId);
    setSelectedFiles(updatedFiles);
  };

  useEffect(() => {
    const getLabeling = () => {
      setLoading(true);
      FileService.getLabels()
        .then((response) => {
          if (response.data.status === 200) {
            setLabels(response.data.data);
          }
          setLoading(false);
        })
        .catch((error) => {
          setLoading(false);
        });
    };
    getLabeling();
  }, [state?.labels]);

  // Handle label item click to select/unselect labels
  const handleItemColor = (item) => {
    const newLabelChecked = { ...labelChecked };
    if (newLabelChecked[item.label_name]) {
      delete newLabelChecked[item.label_name]; // Uncheck if already checked
      setSelectedLabels(prev => prev.filter(label => label !== item.label_id));
    } else {
      newLabelChecked[item.label_name] = true; // Check the label
      setSelectedLabels(prev => [...prev, item.label_id]);
    }
    setLabelChecked(newLabelChecked);
  };

  // Filter labels based on input
  const filterLabel = (e) => {
    if (e.target.value !== "") {
      setLabels(
        labels.filter((item) =>
          item?.label_name?.toLowerCase().includes(e.target.value?.toLowerCase())
        )
      );
    } else {
      FileService.getLabels().then((response) => {
        if (response.data.status === 200) {
            setLabels(response.data.data)
        }
      });
    }
  };
  
  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-section"]}>
          <h4>Upload File</h4>
          <div className={styles["label-list"]}>
            <form autocomplete="off" className={styles["label-input"]}>
              <input
                placeholder="Search Label"
                type="text"
                name="label-list"
                onChange={filterLabel}
              />
            </form>
            <div className={styles.labels}>
              {labels?.length > 0 || !loading
                ? labels?.map((item, index) => (
                    <div className={styles["label-listing"]} key={index + 1}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            backgroundColor: item?.label_color,
                            width: "21px",
                            height: "10px",
                            borderRadius: "0px 23px 23px 0px",
                          }}
                        ></span>
                        <span>{item?.label_name}</span>
                      </div>
                      <div>
                        <input
                          type="checkbox"
                          onChange={() => handleItemColor(item)}
                          checked={labelChecked[item?.label_name]}
                        />
                      </div>
                    </div>
                  ))
                : "Loading..."}
            </div>

            <button type="button" onClick={openCreateModal}>
              <FaPlus /> Create Label
            </button>
          </div>
          <div className={styles["modal-top"]}>
            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              onChange={handleFileChange}
              accept="application/pdf"
              multiple
            />
            <label
              htmlFor="fileInput"
              className={styles["file-upload-label"]}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div
                className={styles["filemanagment-content"]}
                style={{ cursor: "pointer" }}
              >
                <div className={styles["CircleIcon-icon"]}>
                  <BoxIcon className={styles["boxicon"]} />
                </div>
                <div>
                  <h3>Click or drag file to this are to upload</h3>
                  <p>Support for a single or bulk upload </p>
                </div>
              </div>
            </label>
          </div>{" "}
          {selectedFiles?.length > 0 &&
            selectedFiles?.map((item) => (
              <div className={styles["filemanagment-icons"]}>
                <div className={styles["pdf-icons"]}>
                  <img src={FileImage} /> {item.name}
                </div>
                <BsTrash
                  onClick={() => fileRemove(item.name)}
                  style={{ cursor: "pointer" }}
                />
              </div>
            ))}
          <div className={styleModal["modal-content"]}>
            <button
              type="submit"
              className={styleModal["create-btn"]}
              onClick={uploadFiles}
              disabled={
                !selectedFiles || !selectedFiles?.length > 0
              }
            >
              {loadingFile ? <BtnLoader/> : "Upload"}
            </button>
            <button className={styleModal["cancel-btn"]} onClick={hideModal}>
              Cancel
            </button>
            {fileError && <p style={{ color: "red" }}>{fileError}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadFileManagmentModal;
