import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdModeEditOutline } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "../../app.module.css";
import { BackArrow } from "../../assets/svgicons/svgicons";
import ModalInput from "../../components/input/ModalInput";
import ModalSelect from "../../components/input/ModalSelect";
import AddPermissionModal from "../../components/model/add_permission_model/Add_Permission_Modal";
import DeleteModal from "../../components/model/deleteModal/DeleteModal";
import useDisableDefaultSelectOption from "../../hooks/useDisableDefaultSelectOption";
import useRole from "../../hooks/useRole";
import RoleService from "../../services/RoleService";
import usePagination from "../../hooks/usePagination";
import TableFooter from "../../components/table_footer/Table_footer";
import BtnLoader from "../../components/Loader/BtnLoader";
import PermissionService from "../../services/PermissionService";
import NoFoundImage from "../../assets/images/text.png"

const RoleDetails = () => {
  const [formData, setFormData] = useState({
    role_name: "",
    role_description: "",
  });

  const [permissions, setPermissions] = useState([]);
  const [isShowModal, setIsShowModal] = useState(false);
  const [isPermissionModal, setIsPermissionModal] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get("id");

  const [loading, setLoading] = useState({
    delete: false,
    get: false,
    update: false,
  });

  const [search, setSearch] = useState("");

  const { roles } = useRole(setLoading);
  const {
    currentPage,
    itemsPerPage,
    totalItems,
    currentItems,
    setCurrentPage,
    setItemsPerPage,
  } = usePagination(permissions, search, "permissions");

  useDisableDefaultSelectOption();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const roleId = queryParams.get("id");
      const permissionsResponse = await PermissionService.getAllPermissions(
        roleId
      );

      if (permissionsResponse.status === 200) {
        const { data: { role_name, description } } = permissionsResponse.data;
        setFormData({ role_name, description });
        setPermissions(permissionsResponse.data.data.permissions);
      }
    } catch (error) { }
  };

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const id = queryParams.get("id");
      if (!id) {
        return;
      }

      setLoading((prev) => ({ ...prev, update: true }));
      const response = await RoleService.updateRole(changedFields, id);
      setTimeout(() => {
        navigate("/roleandpermission");
      }, response.data.status && 1000);
      setLoading((prev) => ({ ...prev, update: false }));
      toast(response.data.msg);
    } catch (error) {
      toast(error?.response?.data.msg);
      setLoading((prev) => ({ ...prev, update: false }));
    }
  };

  const handleDeleteConfirmation = async () => {
    setLoading((prev) => ({ ...prev, delete: true }));
    try {
      const id = queryParams.get("id");
      const response = await RoleService.deleteRole(id);
      setIsShowModal(false);
      setTimeout(() => {
        navigate("/roleandpermission");
      }, response.data.status && 1000);
      setLoading((prev) => ({ ...prev, delete: false }));
      toast(response.data.msg);
    } catch (error) {
      toast(error?.response?.data.msg);
      setLoading((prev) => ({ ...prev, delete: false }));
    }
  };

  const activateTabs = (tab) => {
    setActiveTab(tab);
  };

  const handleDeleteModal = () => {
    setIsShowModal(!isShowModal);
  };

  const handleChangeSearch = (name, value) => {
    setSearch(value);
  };

  return (
    <div className={styles["details-section"]}>
      {isShowModal &&
        createPortal(
          <DeleteModal
            onHide={handleDeleteModal}
            onDelete={handleDeleteConfirmation}
            loading={loading?.delete}
            module="role"
          />,
          document.body
        )}
      {isPermissionModal && (
        <AddPermissionModal
          hideModal={setIsPermissionModal}
          permissionsData={permissions}
          roleId={id}
          setPermissionsData={setPermissions}
        />
      )}
      <div className={styles.headings}>
        <div>
          <h1>
            <div onClick={() => navigate("/roleandpermission")}>
              <BackArrow />
            </div>
            Back
          </h1>
          {activeTab === 2 && (
            <form autoComplete="off">
              <ModalInput
                type="text"
                name="search"
                placeholder="Search"
                value={search}
                onChange={handleChangeSearch}
                className={styles.searchPermission}
              />
            </form>
          )}
        </div>
        {activeTab === 2 && (
          <>
            <button
              type="submit"
              onClick={() => setIsPermissionModal(!isPermissionModal)}
            >
              <MdModeEditOutline /> Update Permissions
            </button>
          </>
        )}
      </div>
      <div className={styles["details-table"]}>
        <div className={styles["top-buttons"]}>
          <button
            className={activeTab === 1 ? styles["active-top-button"] : ""}
            onClick={() => activateTabs(1)}
          >
            Role
          </button>
          <button
            className={activeTab === 2 ? styles["active-top-button"] : ""}
            onClick={() => activateTabs(2)}
          >
            Permissions
          </button>
        </div>
        {activeTab === 1 && (
          <div className={styles["settings-table-detail"]}>
            <form onSubmit={handleSubmit}>
              <div className={styles["form-label"]}>
                <label htmlFor="name">Name</label>
                <ModalInput
                  type="text"
                  name="role_name" // Add name attribute
                  placeholder="Role Name"
                  value={formData.role_name}
                  onChange={handleChange}
                  className="roledetail-inputs"
                />

                <label htmlFor="name">Description</label>
                <ModalInput
                  type="text"
                  name="description" // Add name attribute
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  className="roledetail-inputs"
                />

                <label htmlFor="name">Role Type</label>
                <ModalSelect name="role_type" onChange={handleChange}>
                  <option value="-1">Please Select Role Type</option>
                  <option value="Admin" selected={formData?.role_name === "Admin"}>Admin</option>
                  <option value="Default User" selected={formData?.role_name === "Default User"}>Default User</option>
                </ModalSelect>
              </div>
              <div className={styles["details-content"]}>
                <button className={styles["save-btn"]} type="submit">
                  {loading?.update ? <BtnLoader /> : "Update"}
                </button>
              </div>
              <div className={styles["bottom-content"]}>
                <div>
                  <h3>Delete Role</h3>
                  <p>Once confirmed, this operation can't be undone</p>
                </div>
                <div>
                  <button type="button" onClick={handleDeleteModal}>
                    Remove This Role
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
        {activeTab === 2 && (
          <>
            <div className={styles["details-containerPermission"]}>
              <div className={styles['table-bg']}>
                <table>
                  <thead>
                    <tr>
                      <th style={{ padding: "20px 45px", textAlign: "left" }}>Permissions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems?.length > 0 &&
                      currentItems?.map((permission, index) => (
                        <tr key={index + 1}>
                          <td style={{ padding: "20px 45px", textAlign: "left" }}>{permission.permission_name}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                {currentItems?.length === 0 && <img src={NoFoundImage} className={styles.notFoundImage} />}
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
          </>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default RoleDetails;
