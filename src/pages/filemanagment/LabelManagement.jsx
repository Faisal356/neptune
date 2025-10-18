import React, { useContext, useEffect, useState } from "react";
import styles from "../../app.module.css";
import UploadFileManagmentModal from "../../components/model/filemanagmentmodal/UploadFileManagmentModal";
import FileService from "../../services/FileService";
import TableFooter from "../../components/table_footer/Table_footer";
import usePagination from "../../hooks/usePagination";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import CreateLabel from "../../components/model/create-label/CreateLabel";
import { useNavigate } from "react-router-dom";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { createPortal } from "react-dom";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { FaPlus } from "react-icons/fa6";
import ModalInput from "../../components/input/ModalInput";
import { BsEye, BsTrash } from "react-icons/bs";
import NoFoundImage from "../../assets/images/text.png"
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import CollectionContext from "../../context/Config/CollectionContext";


function LabelManagment() {
  const [isShowModal, setIsShowModal] = useState(false);
  const [createLabelModel, setCreateLabelModel] = useState(false);
  
  const [error, setError] = useState("");
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [labelId, setLabelId] = useState(null);
  const { dispatchConfig, state:{labels} } = useContext(CollectionContext);

  const [files, setFiles] = useState([]);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });

  const [search, setSearch] = useState("");

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(labels, search, "labels");

  const navigate = useNavigate();

  useEffect(() => {
    const getAllLabels = () => {
      setLoading((prev) => ({ ...prev, get: true }));
      FileService.getLabels()
        .then((response) => {
          if (response.data.status === 200) {
            dispatchConfig({ type: "labels", payload: response.data.data });
          }
          setLoading((prev) => ({ ...prev, get: false }));
        })
        .catch((error) => {
          setError(error.message);
          setLoading((prev) => ({ ...prev, get: false }));
        });
    };
    getAllLabels();
  }, []);

  const openCreateModal = () => {
    setCreateLabelModel(!createLabelModel);
    setIsShowModal(!isShowModal);
  };

  const handleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const fileView = (label) => {
    navigate(`/filemanagement/${label}/files`);
  };

  const handleDeleteModal = (id) => {
    setIsDeleteModalVisible(!isDeleteModalVisible);
    setLabelId(id);
  };

  const deleteLabel = () => {
    setLoading((prev) => ({ ...prev, delete: true }));
    FileService.deleteLabel(labelId)
      .then((response) => {
        FileService.getLabels().then((response1) => {
          if (response1.data.status === 200) {
            dispatchConfig({ type: "labels", payload: response1.data.data });
          }
        });
        handleDeleteModal(labelId);
        setLoading((prev) => ({ ...prev, delete: false }));
      })
      .catch((error) => {
        setLoading((prev) => ({ ...prev, delete: false }));
      });
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {isShowModal && (
          createPortal(<UploadFileManagmentModal
            hideModal={handleModal}
            openCreateModal={openCreateModal}
          />, document.body)
        )}
        {createLabelModel && createPortal(<CreateLabel labels={labels} toggleAllModel={openCreateModal} />, document.body)}
        {isDeleteModalVisible &&
          createPortal(
            <DeleteModal
              onHide={handleDeleteModal}
              onDelete={deleteLabel}
              loading={loading.delete}
              module="label"
            />,
            document.body
          )}
        <div className={styles.upperhead}>
          <h4>Labels</h4>
          {(isAdminRole || isSuperRole) && <button type="submit" onClick={() => handleModal(true)}>
            <FaPlus />Upload File
          </button>}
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
                  {(isAdminRole || isSuperRole) && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {
                  currentItems?.length > 0 &&
                  currentItems?.map((item, index) => (
                    <tr key={index + 1}>
                      <td
                      >
                        <span
                          style={{ backgroundColor: `${item?.label_color}`,marginRight:"20px" }}
                          className={styles.label}
                        ></span>
                        {item?.label_name}
                      </td>
                      <td>
                        <div className={styles.fileTableIcon}>
                          <BsEye onClick={() => fileView(item?.label_id)} />
                          <BsTrash
                            onClick={() => handleDeleteModal(item?.label_id)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}

              </tbody>
              {error && <h2 style={{ padding: '15px' }}>{error}</h2>}
            </table>
            {currentItems?.length === 0 && !loading?.get && !error && <img src={NoFoundImage} className={styles.notFoundImage} />}
            {loading?.get && <TablePlaceholder count={4} columnsPerPage={10} />}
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
      </section>
      <ToastContainer />
    </>
  );
}

export default LabelManagment;
