import React, { useEffect, useState } from "react";
import styles from "../../app.module.css";
import UploadFileManagmentModal from "../../components/model/filemanagmentmodal/UploadFileManagmentModal";
import FileService from "../../services/FileService";
import TableFooter from "../../components/table_footer/Table_footer";
import usePagination from "../../hooks/usePagination";
import { BackArrow, DotsIcon } from "../../assets/svgicons/svgicons";
import TableMenu from "../../components/table_menu/TableMenu";
import CreateLabel from "../../components/model/create-label/CreateLabel";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import FileImage from "../../assets/images/file-pdf.png";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsDownload, BsTrash } from "react-icons/bs";
import NoFoundImage from "../../assets/images/text.png"

function FileManagment() {
  const [isShowModal, setIsShowModal] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [fileId, setFileId] = useState(null);
  const [tableMenu, setTableMenu] = useState(false);
  const [createLabelModel, setCreateLabelModel] = useState(false);

  const [files, setFiles] = useState([]);
  const [labels, setLabels] = useState([]);
  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });

  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const pathname = location.pathname.split("/")[2].replace(/%20/g, ' ');

  const toggleRef = toggleMenu(tableMenu);

  useEffect(() => {
    const getAllFiles = () => {
      setLoading((prev) => ({ ...prev, get: true }));
      FileService.getFile(pathname)
        .then((response) => {
          if (response.data.status === 200) {
            setFiles(response.data.data);
          }
          setLoading((prev) => ({ ...prev, get: false }));
        })
        .catch((error) => {
          setError(error.message);
          setLoading((prev) => ({ ...prev, get: false }));
        });
    };
    getAllFiles();
  }, []);

  useEffect(() => {
    const getAllLabels = () => {
      setLoading((prev) => ({ ...prev, get: true }));
      FileService.getLabels()
        .then((response) => {
          if (response.data.status === 200) {
            setLabels(response.data.data);
            setLoading(false);
          }
          setLoading((prev) => ({ ...prev, get: false }));
        })
        .catch((error) => {
          setLoading((prev) => ({ ...prev, get: false }));
        });
    };
    getAllLabels();
  }, []);

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(files, search, "files");

  const handleModal = () => {
    setIsShowModal(!isShowModal);
    setTableMenu(false);
  };

  const handleDeleteModal = (id) => {
    setIsDeleteModalVisible(!isDeleteModalVisible);
    setFileId(id);
  };

  const deleteFile = () => {
    setLoading((prev) => ({ ...prev, delete: true }));
    FileService.deleteFile(pathname,fileId)
      .then((response) => {
        FileService.getFile(pathname).then((response1) => {
          if (response.data.status === 200) {
            setFiles(currentItems?.length === 0 ? [] : response1.data.data);
          }
        });
        handleDeleteModal(fileId);
        setLoading((prev) => ({ ...prev, delete: false }));
      })
      .catch((error) => {
        setLoading((prev) => ({ ...prev, delete: false }));
      });
  };

  const handleDownalod = (filename) => {
    var link = document.getElementById("downloadLink");
    link.href = filename;
    link.download = filename;
    link.click();
  };

  const tableMenuToggle = (fileId) => {
    setTableMenu((prev) => (prev === fileId ? null : fileId));
  };

  const openCreateModal = () => {
    setCreateLabelModel(!createLabelModel);
    setIsShowModal(!isShowModal);
    setTableMenu(false);
  };

  const goToLabel = () => {
    navigate("/labelmanagment");
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {/* {isShowModal &&
          createPortal(
            <UploadFileManagmentModal
              hideModal={handleModal}
              openCreateModal={openCreateModal}
              setFiles={setFiles}
            />,
            document.body
          )} */}
        {createLabelModel &&
          createPortal(
            <CreateLabel labels={labels} toggleAllModel={openCreateModal} />,
            document.body
          )}
        {isDeleteModalVisible &&
          createPortal(
            <DeleteModal
              onHide={handleDeleteModal}
              onDelete={deleteFile}
              loading={loading.delete}
              module="file"
            />,
            document.body
          )}
        <div className={styles.headingsFile}>
          <div onClick={() => navigate("/labelmanagment")}>
            <BackArrow />
          </div>
          <h1>Back</h1>
        </div>

        <div className={styles.upperhead}>
          <h4>Files</h4>
          {/* {(isAdminRole || isSuperRole) && (
            <button type="submit" onClick={() => handleModal(true)}>
              <FaPlus />
              Upload File
            </button>
          )} */}
        </div>
        <form autoComplete="off">
          <ModalInput
            type="text"
            name="search"
            placeholder="Search"
            value={search}
            onChange={handleChange}
            className={styles.search}
          />
        </form>
        <div className={styles["table-container"]}>
        <div className={styles['table-bg']}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Path</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems?.map((item, index) => (
                  <tr
                    key={item.document_id}
                  >
                    <td
                    >
                      <div className={styles["table-flex"]}>
                      <img src={FileImage} />
                      {item?.document_name}
                      </div>
                    </td>
                    <td>{item.document_path.slice(0,41)}</td>
                    <td>
                      {(isAdminRole || isSuperRole) && (
                        <div className={styles.fileTableIcon}>
                          <BsDownload
                            onClick={() =>
                              handleDownalod(item?.document_id, item?.document_name,item?.document_path)
                            }
                          />
                          <BsTrash
                            onClick={() => handleDeleteModal(item?.document_id)}
                          />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
            {error && <h2 style={{ padding: "15px" }}>{error}</h2>}
          </table>
          {currentItems?.length === 0 && !loading.get && !error && <img src={NoFoundImage} className={styles.notFoundImage}/>}
          {loading.get && <TablePlaceholder count={4} columnsPerPage={10} />}
          </div>
        </div>
        <TableFooter
          currentPage={currentPage}
          totalPages={Math.ceil(totalItems / itemsPerPage)}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          setCurrentPage={setCurrentPage}
          setItemsPerPage={setItemsPerPage}
        />
        <a href="#" id="downloadLink" style={{ display: "none" }}></a>
      </section>
      <ToastContainer />
    </>
  );
}

export default FileManagment;
