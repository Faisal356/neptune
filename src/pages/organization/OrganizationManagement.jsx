import React from "react";
import styles from "../../app.module.css";
import { useState } from "react";
import AddOrganizationModal from "../../components/model/add_organization_model/Add_Organization_Modal";
import useOrganization from "../../hooks/useOrganization";
import TableMenu from "../../components/table_menu/TableMenu";
import { DotsIcon } from "../../assets/svgicons/svgicons";
import OrganizationService from "../../services/OrganizationService";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import TablePlaceholder from "../../components/TablePlaceholder/TablePlaceholder";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import { createPortal } from "react-dom";
import { FaPlus } from "react-icons/fa6";
import toggleMenu from "../../hooks/toggleMenu";
import ModalInput from "../../components/input/ModalInput";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import NoFoundImage from "../../assets/images/text.png"
import { isSuperRole } from "../../libs/Role";


export default function OrganizationManagement() {
  const [addOrganizationModel, setAddOrganizationModel] = useState(false);
  const [tableMenu, setTableMenu] = useState(false);
  const [isShowDelete, setIsShowDelete] = useState(false);
  const [loading, setLoading] = useState({
    get: false,
    delete: false,
  });
  const { organizations, setOrganizations,error } = useOrganization(setLoading);
  const [itemid, setItemId] = useState(null);
  const [search, setSearch] = useState("");

  const {toggleRef} = toggleMenu(tableMenu);

  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(organizations,search,"organizations");

  const tableMenuToggle = (role_id) => {
    setTableMenu((prev) => (prev === role_id ? null : role_id));
    setItemId(role_id);
  };


  const OrganizationModel = () => {
    setAddOrganizationModel(!addOrganizationModel);
    setTableMenu(false);
  };

  const handleChange = (name, value) => {
    setSearch(value);
  };

  return (
    <>
      <section className={styles.containertable}>
        {addOrganizationModel && (
          createPortal(<AddOrganizationModal
            setOrganizations={setOrganizations}
            onHideModel={OrganizationModel}
          />,document.body)
        )}
        {isShowDelete && (
          createPortal(<DeleteModal
            onHide={() => setIsShowDelete(!isShowDelete)}
            onDelete={() => handleDeleteConfirmation(itemid)}
            loading={loading.delete}
            module="organization"
          />,document.body)
        )}
        <div className={styles.upperhead}>
          <h4>Organizations</h4>
          {isSuperRole && <button
            type="submit"
            onClick={() => {
              OrganizationModel(true);
            }}
          >
            <FaPlus/>Create Organization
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
              <th>Organization ID</th>
              <th>Organization Name</th>
              {isSuperRole && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 &&
                currentItems.map((organization, index) => (
                  <tr key={index + 1} ref={index === currentItems.length -1 ? toggleRef:null}>
                    <td>{organization?.organization_id}</td>
                    <td>{organization?.organization_name}</td>
                    {isSuperRole && <td>
                     <Link to={`/organizationdtl?id=${organization?.organization_id}`}><div
                      className={styles.viewIcon}
                      >
                        <BsEye />
                      </div>
                      </Link>
                    </td>}
                  </tr>
                ))}
            </tbody>
            {error &&
              <h2 style={{ padding: "15px" }}>{error}</h2>
            }
          </table>
          {currentItems?.length === 0 && !loading.get && !error && <img src={NoFoundImage} className={styles.notFoundImage}/>}
          {loading.get &&  <TablePlaceholder count={4} columnsPerPage={10} />}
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
