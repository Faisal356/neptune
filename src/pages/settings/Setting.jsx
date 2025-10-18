import React, { useEffect, useRef, useState } from "react";
import styles from "../../app.module.css";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import TableMenu from "../../components/table_menu/TableMenu";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import CreateSettingModal from "../../components/model/create-setting/CreateSettingModal";
import useSetting from "../../hooks/useSetting";
import { createPortal } from "react-dom";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png"

export default function Setting() {
  const [tableMenu, setTableMenu] = useState(null);
  const [isShowDelete, setIsShowDelete] = useState(false);
  const [isShowModal, setIsShowModal] = useState(false);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });
  const { settings, setSettings,error } = useSetting(setLoading);
  const [itemId, setItemId] = useState(null);

  const {toggleRef} = toggleMenu(tableMenu);

  const [search, setSearch] = useState("");

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(settings,search,"settings");

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
    setTableMenu(!tableMenu);
  };

  const tableMenuToggle = (settingId) => {
    setTableMenu((prev) => (prev === settingId ? null : settingId));
    setItemId(settingId);
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {isShowModal &&
          createPortal(
            <CreateSettingModal
              setSettings={setSettings}
              hideModal={_handleModal}
            />,
            document.body
          )}
        {isShowDelete &&
          createPortal(
            <DeleteModal
              onHide={() => setIsShowDelete(false)}
              onDelete={() => handleDeleteConfirmation(itemId)}
              loading={loading.delete}
              module="setting"
            />,
            document.body
          )}
        <div className={styles.upperhead}>
          <h4>Settings</h4>
          {(isAdminRole || isSuperRole) && (
            <button type="submit" onClick={() => _handleModal(true)}>
              <FaPlus />
              Create Setting
            </button>
          )}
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
                <th>Title</th>
                <th>Description</th>
                <th>Model</th>
                <th>Platform</th>
                <th>Temperature</th>
                <th>Token</th>
                {(isAdminRole || isSuperRole) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems.map((setting, index) => (
                  <tr
                    key={index + 1}
                    ref={index === currentItems.length - 1 ? toggleRef : null}
                  >
                    <td>{setting?.name}</td>
                    <td>{setting?.description}</td>
                    <td>{setting?.platform?.toLowerCase()}</td>
                    <td>
                      {setting.temperature !== null && setting?.temperature}
                    </td>
                    <td>
                      {setting.token_size !== null && setting?.token_size}
                    </td>
                    <td>
                      <div className={styles.modelTags}>
                        {setting?.model?.toLowerCase()}
                      </div>
                    </td>
                    <td>
                      {(isAdminRole || isSuperRole) && (
                        <Link to={`/settingdetl?id=${setting?.agent_setting_id}`}><div
                          className={styles.viewIcon}
                        >
                          <BsEye />
                        </div></Link>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
            {error && (
              <h2 colSpan="5" style={{ padding: "15px" }}>
                {error}
              </h2>
            )}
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
      </section>
      <ToastContainer />
    </>
  );
}
  