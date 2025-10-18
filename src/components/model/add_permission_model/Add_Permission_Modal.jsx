import React, { useState, useEffect } from "react";
import permissionStyle from "../add_permission_model/add_permission_modal.module.css";
import styles from "../../../app.module.css";
import ModalInput from "../../input/ModalInput";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import { SlArrowDown } from "react-icons/sl";
import { IoIosSearch } from "react-icons/io";
import PermissionService from "../../../services/PermissionService";
import { toast } from "react-toastify";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../Loader/BtnLoader";
import { RiArrowDownSLine } from "react-icons/ri";

const AddPermissionModal = ({ hideModal, permissionsData, roleId, setPermissionsData }) => {
  const [permissions, setPermissions] = useState(permissionsData.map((item) => item.permission_id));
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [permissionNames, setPermissionNames] = useState(permissionsData.map((item) => item.permission_name));
  const [searchText, setSearchText] = useState("");
  const [defaultList, setDefaultList] = useState([]);
  const [filteredPermissions, setFilteredPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  useDisableDefaultSelectOption();

  useEffect(() => {
    const fetchDefaultList = async () => {
      try {
        const response = await PermissionService.getAllPermission();
        if (response.status === 200) {
          setDefaultList(response.data.data);
          setFilteredPermissions(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching permissions:", error);
      }
    };

    fetchDefaultList();
  }, [permissions]);

  const handlePermissionSelect = (permissionId, permissionName) => {
    const updatedPermissions = [...permissions];
    const updatedPermissionNames = [...permissionNames];

    const permissionIndex = updatedPermissions.findIndex(
      (p) => p === permissionId
    );

    const permissionIndexName = updatedPermissionNames.findIndex(
      (p) => p === permissionName
    );

    if (permissionIndex === -1) {
      updatedPermissionNames.push(permissionName);
      updatedPermissions.push(permissionId);
    } else {
      updatedPermissionNames.splice(permissionIndexName, 1);
      updatedPermissions.splice(permissionIndex, 1);
    }

    setPermissionNames(updatedPermissionNames);
    setPermissions(updatedPermissions);
    setSearchText("");
  };

  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchText(value);
    const filtered = defaultList.filter((permission) =>
      permission.permission_name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredPermissions(filtered);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await PermissionService.updateRolePermission(
        { permissions: permissions },
        roleId
      );
      if (response.data.status === 200) {
        hideModal();
        setPermissionsData(response.data.data.map((item) => ({ route_name: item })));
      }
      toast(response.data.msg);
    } catch (error) {
      toast(error.response.data.msg);
    }
    setLoading(false);
  };

  return (
    <div className={styles["model-wrapper"]}>
      <div className={styles["model-container"]}>
        <div className={styles["modal-tital"]}>
          <h3>Update Permissions</h3>
          <div onClick={() => hideModal()}>
            <CrossIcon />
          </div>
        </div>
        <div className={styles["modal-section"]}>
          <form
            onSubmit={handleSubmit}
            autoComplete="off"
            className={styles["form-label"]}
          >
            <div className={permissionStyle.inputContainer}>
              <ModalInput
                label="Select permissions from existing APIs"
                type="text"
                name="permissions"
                placeholder="Select Permission"
                value={permissionNames.map((item) => item).join(", ")}
              />
              <RiArrowDownSLine

                className={permissionStyle.arrowIcon}
                onClick={() => setDropdownVisible(!dropdownVisible)}
              />
            </div>
            {!dropdownVisible && (
              <div className={permissionStyle.dropdownContainer}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    width: "100%",
                  }}
                >

                  <IoIosSearch className={permissionStyle.iconsearch} />
                  <input
                    type="text"
                    name="search_text-input"
                    placeholder="Search Permission"
                    className={permissionStyle.searchinput}
                    value={searchText}
                    onChange={handleInputChange}
                  />
                </div>
                <div className={permissionStyle.horizontal}></div>
                <div className={permissionStyle.ulcontainer}>
                  <ul>
                    {filteredPermissions.map((item, index) => (
                      <li
                        key={index}
                      >
                        <input
                          type="checkbox"
                          id={`permission_${index}`}
                          value={item.permission_id}
                          onChange={() =>
                            handlePermissionSelect(item.permission_id, item.permission_name)
                          }
                          checked={permissions.includes(
                            item.permission_id,
                          )}
                        />
                        <label htmlFor={`permission_${index}`}>
                          {item.permission_name}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className={styles["modal-content"]}>
              <button type="submit" className={styles["create-btn"]}>
                {loading ? <BtnLoader /> : "Update"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AddPermissionModal;
