import styles from "../../app.module.css";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import { useState } from "react";
import TableFooter from "../../components/table_footer/Table_footer";
import TableMenu from "../../components/table_menu/TableMenu";
import usePagination from "../../hooks/usePagination";
import useRole from "../../hooks/useRole";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import RoleModal from "../../components/model/role_modal/RoleModal";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png"
import { isSuperRole } from "../../libs/Role";

const RoleAndPermission = () => {
  const [isShowModal, setIsShowModal] = useState(false);
  const [tableMenu, setTableMenu] = useState(false);
  const [isShowDelete, setIsShowDelete] = useState(false);

  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });

  const { roles,error,setRoles } = useRole(setLoading);

  const [search, setSearch] = useState("");

  const [itemId, setItemId] = useState(null);

  const {toggleRef} = toggleMenu(tableMenu)

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(roles,search,"roles");

  const tableMenuToggle = (roleId) => {
    setTableMenu((prev) => (prev === roleId ? null : roleId));
    setItemId(roleId);
  };

  const _handleModal = () => {
    setIsShowModal(!isShowModal);
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {isShowModal && (
          createPortal(<RoleModal hideModal={_handleModal} setRoles={setRoles} />,document.body)
        )}
        {isShowDelete && (
          createPortal(<DeleteModal
            onHide={() => setIsShowDelete(!isShowDelete)}
            onDelete={() => handleDeleteConfirmation(itemId)}
            loading={loading.delete}
            module="role"
          />,document.body)
        )}
        <div className={styles.upperhead}>
          <h4>Roles</h4>
          {isSuperRole && <button
            type="submit"
            onClick={() => {
              _handleModal(true);
              setTableMenu(false);
            }}
          >
          <FaPlus/>  Create Role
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
              <th>Role ID</th>
              <th>Description</th>
              <th>Role Type</th>
              {isSuperRole && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems?.map((item, index) => (
                  <tr key={index + 1} ref={index === currentItems?.length -1 ? toggleRef:null}>
                    <td>{item?.role_name}</td>
                    <td>{item.role_id}</td>
                    <td>{item?.description}</td>
                    <td>{item?.role_type}</td>
                    {isSuperRole && <td>
                      <Link to={`/roledtl?id=${item.role_id}`}><div className={styles.viewIcon} onClick={() => tableMenuToggle(item?.role_id)}>
                        <BsEye/>
                      </div></Link>
                    </td>}
                  </tr>
                ))}
            </tbody>
            {error &&
              <h2 style={{ padding: "15px" }}>{error}</h2>
            }
          </table>
          {currentItems?.length === 0 && !loading.get && !error && <img src={NoFoundImage} className={styles.notFoundImage}/>}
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
        <ToastContainer />
      </section>
    </>
  );
};

export default RoleAndPermission;
