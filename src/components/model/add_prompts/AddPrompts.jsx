import React, { useContext, useState } from "react";
import styleModal from "../../../app.module.css";
import { CrossIcon } from "../../../assets/svgicons/svgicons";
import ModalInput from "../../input/ModalInput";
import ModalSelect from "../../input/ModalSelect";
import PromptsService from "../../../services/PromptsService";
import ModalTextarea from "../../input/ModalTextarea";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";
import UserContext from "../../../context/UserContext";
import { isAdminRole, isSuperRole } from "../../../libs/Role";
import useOrganization from "../../../hooks/useOrganization";
import useDisableDefaultSelectOption from "../../../hooks/useDisableDefaultSelectOption";

const AddPrompts = ({ hideModel, setPrompts }) => {

  const [loading, setLoading] = useState({
    get:false,
    create:false
  });

  const [promptData, setPromptData] = useState({
    name: "",
    description: "",
    prompt_text: "",
    organization_id:"",
  });

  const {organizations} = useOrganization(setLoading);

  useDisableDefaultSelectOption();

  const {user} = useContext(UserContext);

  const handleChange = (name, value) => {
    setPromptData({
      ...promptData,
      [name]: value,
    });
  };

  const createPrompt = async (e) => {
    e.preventDefault();
    const allValues = Object.values(promptData).every((value) => value);
    if (!allValues) {
      toast("All fields are required");
      return;
    }
    setLoading(true);
    PromptsService.createPrompt(promptData)
      .then((response) => {
        if (response.data.status === 200) {
          hideModel();
          setPrompts((prev) => [response.data.data,...prev]);
        }
        toast(response.data.msg);
        setLoading(false);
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
          <h3>Prompt</h3>
          <div onClick={hideModel} style={{ cursor: "pointer" }}>
            <CrossIcon />
          </div>
        </div>
        <div className={styleModal["modal-section"]}>
          <form action="" className={styleModal["form-label"]} autoComplete="off">
            <ModalInput
              label="Name"
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              value={promptData.name}
            />

            <ModalInput
              label="Prompt Text"
              type="text"
              name="prompt_text"
              placeholder="Prompt Text"
              onChange={handleChange}
              value={promptData.prompt_text}
            />
   
            <ModalSelect label="Organization" onChange={handleChange} name="organization_id">
            <option value="-1">Please Select Organization</option>
                {isSuperRole && organizations.map((item,index)=>(
                  <option key={index+1} value={item?.organization_id}>{item?.organization_name}</option>
              ))}
              {isAdminRole && <option value={user.organization_id}>{user.organization_id}</option> }
            </ModalSelect> 
       
            <ModalTextarea
              label="Prompt Description"
              type="text"
              name="description"
              placeholder="Prompt Description"
              onChange={handleChange}
              value={promptData.description}
            />

            <div className={styleModal["modal-content"]}>
              <button
                className={styleModal["create-btn"]}
                type="submit"
                onClick={createPrompt}
              >
                {loading.create ? <BtnLoader/>: "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPrompts;
