import React, { useState } from "react";
import styles from "../../app.module.css";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import AddPrompts from "../../components/model/add_prompts/AddPrompts";
import usePrompt from "../../hooks/usePrompt";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import TableMenu from "../../components/table_menu/TableMenu";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png"


export default function Prompt() {
  const [tableMenu, setTableMenu] = useState(null);
  const [isShowDelete, setIsShowDelete] = useState(false);
  const [isShowModal, setIsShowModal] = useState(false);

  const [loading, setLoading] = useState({
    get:false,
    delete:false
  });
  const { prompts, setPrompts,error } = usePrompt(setLoading);
  const [itemId, setItemId] = useState(null);
  const [expandedItems, setExpandedItems] = useState([]);

  const {toggleRef} = toggleMenu(tableMenu);

  const [search, setSearch] = useState("");

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(prompts,search,"prompts");

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
    setTableMenu(!tableMenu);
  };

  const tableMenuToggle = (promptId) => {
    setTableMenu((prev) => (prev === promptId ? null : promptId));
    setItemId(promptId);
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  const toggleItem = (index) => {
    setExpandedItems((prevExpandedItems) => {
      const newExpandedItems = [...prevExpandedItems];
      newExpandedItems[index] = !newExpandedItems[index];
      return newExpandedItems;
    });
  };


  return (
    <>
      <section className={styles.containertable}>
        {isShowModal && (
          createPortal(<AddPrompts setPrompts={setPrompts} hideModel={_handleModal} />,document.body)
        )}
        {isShowDelete && (
          createPortal(<DeleteModal
            onHide={() => setIsShowDelete(false)} // Hide delete modal
            onDelete={() => handleDeleteConfirmation(itemId)}
            loading={loading.delete}
            module="prompt"
          />,document.body)
        )}
        <div className={styles.upperhead}>
          <h4>Prompts</h4>
          {(isAdminRole || isSuperRole) && <button type="submit" onClick={() => _handleModal(true)}>
            <FaPlus/>Create Prompt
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
                <th>Prompt Text</th>
                <th>Description</th>
                {(isAdminRole || isSuperRole) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems.map((prompt, index) => (
                  <tr key={index+1} ref={index === currentItems.length -1 ? toggleRef:null}>
                    <td>{prompt?.name}</td>
                    <td><p>{expandedItems[index] || prompt.prompt_text?.length <= 15
                        ? prompt.prompt_text
                        : prompt.prompt_text?.slice(0, 15) + "..."}
                      {prompt.prompt_text?.length > 15 && (
                        <span
                          onClick={() => toggleItem(index)}
                          style={{ paddingLeft: "10px", cursor: "pointer" }}
                        >
                          {expandedItems[index] ? "Show less" : "Show more"}
                        </span>
                      )}</p></td>
                    <td>{prompt?.description}</td>
                    <td>
                      {(isAdminRole || isSuperRole) && <Link to={`/promptdtl?id=${prompt.prompt_id}`}><div className={styles.viewIcon}>
                        <BsEye />
                      </div></Link>}
                    </td>
                  </tr>
                ))}
            </tbody>
            {error &&
              <h2 colSpan="5" style={{ padding: "15px" }}>
               {error}
              </h2>
            }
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
