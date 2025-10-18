import React, { useState, useEffect } from "react";
import styles from "../../../app.module.css";
import roleStyle from "../role_modal/role_modal.module.css";
import ModalInput from "../../input/ModalInput";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import PermissionService from "../../../services/PermissionService";
import { IoIosSearch } from "react-icons/io";
import { toast } from "react-toastify";
import ModalTextarea from "../../input/ModalTextarea";
import ModalSelect from "../../input/ModalSelect";
import useRole from "../../../hooks/useRole";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";
import BtnLoader from "../../Loader/BtnLoader";
import RoleService from "../../../services/RoleService";
import { RiArrowDownSLine } from "react-icons/ri";

const RoleModal = ({ hideModal, setRoles }) => {
  const [loading, setLoading] = useState({
    get: false,
    create: false,
  });

  useDisableDefaultSelectOption();

  const { rolesData, setRolesData } = useRole(setLoading);

  const [formData, setFormData] = useState({
    role_name: "",
    description: "",
    role_type: "",
  })

  const [permissions, setPermissions] = useState([]);

  const [permissionNames, setPermissionNames] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [defaultList, setDefaultList] = useState([]);
  const [filteredPermissions, setFilteredPermissions] = useState([]);

  useEffect(() => {
    const fetchDefaultList = async () => {
      try {
        const response = await PermissionService.getAllPermission();
        if (response.status === 200) {
          setDefaultList(response?.data?.data);
          setFilteredPermissions(response?.data?.data);
        }
      } catch (error) { }
    };

    fetchDefaultList();
  }, [permissions]);

  const handlePermissionSelect = (permission, permissionName) => {
    const updatedPermissions = [...permissions];
    const updatedPermissionName = [...permissionNames];
    const permissionIndex = updatedPermissions.findIndex(
      (p) => p === permission
    );

    const permissionIndexNames = updatedPermissionName.findIndex(
      (p) => p === permissionName
    );

    if (permissionIndex === -1) {
      updatedPermissionName.push(permissionName);
      updatedPermissions.push(permission);
    } else {
      updatedPermissionName.splice(permissionIndexNames, 1);
      updatedPermissions.splice(permissionIndex, 1);
    }

    setPermissions(updatedPermissions);
    setPermissionNames(updatedPermissionName);
    // setSearchText("");
  };

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchText(value);
    const filtered = defaultList.filter((permission) =>
      permission.permission_name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredPermissions(filtered);
  };

  console.log(permissions);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allValues = Object.values(formData).every((value) => value);
    if (!allValues) {
      toast("All fields are required");
      return;
    }
    setLoading((prev) => ({ ...prev, create: true }));
    try {
      const response = await RoleService.createRole(formData);
      if (response.data.status === 200) {
        await PermissionService.assignPermissionToRole(response.data.data.role_id, { permissions: permissions });
        hideModal();
        setRoles((prevRoles) => [response.data.data, ...prevRoles]);
      }
      toast(response.data.msg);
      setLoading((prev) => ({ ...prev, create: false }));
    } catch (error) {
      toast(error.response?.data.msg);
      setLoading((prev) => ({ ...prev, create: false }));
    }
  };


  return (
    <div className={styles["model-wrapper"]}>
      <div className={styles["model-container"]}>
        <div className={styles["modal-tital"]}>
          <h3>Create Role</h3>
          <div onClick={hideModal}>
            <CrossIcon />
          </div>
        </div>
        <div className={styles["modal-section"]}>
          <form
            action=""
            className={styles["form-label"]}
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            <ModalInput
              label="Role Name"
              type="text"
              name="role_name"
              placeholder="Role Name"
              value={formData?.role_name}
              onChange={handleChange}
            />

            <ModalTextarea
              label="Role Description"
              name="description"
              placeholder="Role Description"
              value={formData?.description}
              onChange={handleChange}
            />

            <ModalSelect label="Role Type" name="role_type" onChange={handleChange}>
              <option value="-1">Please Select Role Type</option>
              <option value="Admin">Admin</option>
              <option value="Default User">Default User</option>
            </ModalSelect>

            <div className={roleStyle.inputContainer}>
              <ModalInput
                label="Select permissions from existing API’s"
                type="text"
                name="permissions"
                disabled="disabled"
                placeholder="Select Permission"
                value={permissionNames
                  .map((permission) => permission)
                  .join(", ")}
                onChange={handleInputChange}
              />

              <RiArrowDownSLine
                className={roleStyle.arrowIcon}
                onClick={() => setDropdownVisible(!dropdownVisible)}
              />
            </div>

            {dropdownVisible && (
              <div className={roleStyle.dropdownContainer}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    width: "100%",
                  }}
                >

                  <IoIosSearch className={roleStyle.iconsearch} />

                  <input
                    type="text"
                    name="search_text-input"
                    placeholder="Search Permission"
                    className={roleStyle.searchinput}
                    value={searchText}
                    onChange={handleInputChange}
                  />
                </div>
                <div className={roleStyle.horizental}></div>
                <div className={roleStyle.ulcontainer}>
                  <ul>
                    {filteredPermissions?.map((item, index) => (
                      <li key={index}>
                        <input
                          type="checkbox"
                          id={`permission_${index}`}
                          value={item?.permission_id}
                          onChange={() =>
                            handlePermissionSelect(
                              item?.permission_id,
                              item?.permission_name
                            )
                          }
                          checked={permissions.includes(
                            item.permission_id,
                          )}
                        />
                        <label htmlFor={`permission_${index}`}>
                          {item?.permission_name}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className={styles["modal-content"]}>
              <button className={styles["create-btn"]} type="submit">
                {loading.create ? <BtnLoader /> : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;
