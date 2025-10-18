import React, { useState } from "react";
import styleModal from "../../../app.module.css";
import ModalInput from "../../input/ModalInput";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import OrganizationService from "../../../services/OrganizationService";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";

const AddOrganizationModal = ({ onHideModel, setOrganizations }) => {
  const [organization_name, setOrganizationName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setOrganizationName(value);
  };

  const addOrganization = (e) => {
    e.preventDefault();

    // Check if organization_name is empty
    if (!organization_name.trim()) {
      toast("All the field are required");
      return; // Stop further execution
    }

    setLoading(true);
    OrganizationService.createOrganization({ organization_name })
      .then((response) => {
        if (response.data.status === 200) {
          onHideModel();
          setOrganizations((prev) => [response.data.data, ...prev]);
        }
        toast(response.data.msg);
      })
      .catch((error) => {
        toast(error.response.data.msg);
        setLoading(false);
      });
  };

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital"]}>
          <h3>Create Organization</h3>{" "}
          <div onClick={onHideModel} style={{ cursor: "pointer" }}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          <form
            action=""
            className={styleModal["form-label"]}
            onSubmit={addOrganization}
            autoComplete="off"
          >
            <ModalInput
              label="Organization Name"
              type="text"
              name="organization_name"
              id="name"
              placeholder="Organization Name"
              value={organization_name}
              onChange={handleChange}
            />

            <div className={styleModal["modal-content"]}>
              <button className={styleModal["create-btn"]}>
                {loading ? <BtnLoader/> : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddOrganizationModal;
