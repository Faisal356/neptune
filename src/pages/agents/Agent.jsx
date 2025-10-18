import React, { useState } from "react";
import styles from "../../app.module.css";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import TableMenu from "../../components/table_menu/TableMenu";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import CreateBotModal from "../../components/model/create-agent/CreateAgentModal";
import useAgent from "../../hooks/useAgent";
import { createPortal } from "react-dom";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png"


export default function Agent() {
  const [tableMenu, setTableMenu] = useState(null);
  const [isShowDelete, setIsShowDelete] = useState(false);
  const [isShowModal, setIsShowModal] = useState(false);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });
  const { agents, setAgents,error } = useAgent(setLoading);
  const [itemId, setItemId] = useState(null);

  const [search, setSearch] = useState("");

  const {toggleRef} = toggleMenu(tableMenu);

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(agents,search,"agents");

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
    setTableMenu(!tableMenu);
  };

  const tableMenuToggle = (botId) => {
    setTableMenu((prev) => (prev === botId ? null : botId));
    setItemId(botId);
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };


  return (
    <>
      <section className={styles.containertable}>
        {isShowModal &&
          createPortal(
            <CreateBotModal setAgents={setAgents} hideModal={_handleModal} />,
            document.body
          )}
        {isShowDelete &&
          createPortal(
            <DeleteModal
              onHide={() => setIsShowDelete(false)} // Hide delete modal
              onDelete={() => handleDeleteConfirmation(itemId)}
              loading={loading.delete}
              module="agent"
            />,
            document.body
          )}
        <div className={styles.upperhead}>
          <h4>Agents</h4>
          {(isAdminRole || isSuperRole) && (
            <button type="submit" onClick={() => _handleModal(true)}>
              <FaPlus />
              Create Agent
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
                <th>Agent name</th>
                <th>Agent ID</th>
                <th>Agent Description</th>
                <th>Prompt</th>
                <th>Model</th>
                {(isAdminRole || isSuperRole) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems.map((agent, index) => (
                  <tr
                    key={index + 1}
                    ref={index == currentItems.length - 1 ? toggleRef : null}
                  >
                    <td>{agent?.agent_name}</td>
                    <td>{agent?.agent_id}</td>
                    <td>{agent?.agent_description}</td>
                    <td>{agent?.prompt_name}</td>
                    <td>
                      <div className={styles.modelTags}>{agent?.model}</div>
                    </td>
                    <td>
                      {(isAdminRole || isSuperRole) && (
                         <Link to={`/agentdetl?id=${agent.agent_id}`}><div className={styles.viewIcon}>
                         <BsEye/>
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
