import React, { useContext, useMemo, useState } from "react";
import styleModal from "../../../app.module.css";
import { FaChevronRight } from "react-icons/fa6";
import { hsvaToHex, getContrastingColor } from "@uiw/color-convert";
import Swatch from "@uiw/react-color-swatch";
import CollectionContext from "../../../context/Config/CollectionContext";
import FileService from "../../../services/FileService";
import BtnLoader from "../../Loader/BtnLoader";
import { toast } from "react-toastify";

function Point({ color, checked }) {
  if (!checked) return null;
  return (
    <div
      style={{
        height: 8,
        width: 8,
        borderRadius: "50%",
        backgroundColor: getContrastingColor(color),
      }}
    />
  );
}

const CreateLabel = ({ toggleAllModel, labels: labeling }) => {
  const [label_color, setLabelColor] = useState("");
  const [label_name, setLabelName] = useState("");
  const [error, setError] = useState("");
  const [loading,setLoading] = useState(false);

  const { dispatchConfig, state } = useContext(CollectionContext);

  const generateColors = (numColors) => {
    const colors = [];
    for (let i = 0; i < numColors; i++) {
      colors.push(getRandomColor());
    }
    return colors;
  };

  const getRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
  };

  
  const colors = useMemo(()=>{
    return generateColors(78);
  },[])

  const handleChange = (e) => {
    if (
      labeling?.some((item) => item.label !== e.target.value) ||
      state.labels?.label_name !== e.target.value
    ) {
      setError("");
      setLabelName(e.target.value);
    }
  };

  const createLabels = (e) => {
    e.preventDefault();
   setLoading(true);
    if (
      labeling?.some((item) => item.label_name.toLowerCase() === label_name.toLowerCase()) ||
      (state.labels && state.labels?.label_name && state.labels?.label_name.toLowerCase() === label_name.toLowerCase())
    ) {
      setError("This label is already created. Please try a different one.");
      return;
    }

    
    if (
      labeling?.some((item) => item.label_name.toUpperCase() === label_name.toUpperCase()) ||
      (state.labels && state.labels.label_name && state.labels.label_name.toUpperCase() === label_name.toUpperCase())
    ) {
      setError("This label is already created. Please try a different one.");
      return;
    }

    if(label_name?.length === 0){
      setError("Please enter label");
      return;
    }

    if(label_color?.length === 0){
      setError("Please select color for label");
      return;
    }

    let labels = {
      label_name,
      label_color,
    };
   
     FileService.createLabels(labels).then((response)=>{
       if(response.data.status === 200){
          dispatchConfig({ type: "labels", payload: response.data.data });
          toggleAllModel();
       }
       setLoading(false);
       toast(response.data.msg);
       setError("");
     }).catch((error)=>{
      setLoading(false);
      toast(error.response?.data.msg);
     })
  };

  const goToFileModal = () => {
    toggleAllModel();
  };

  return (
    <div className={styleModal["model-wrapper"]}>
      <div className={styleModal["model-container"]}>
        <div className={styleModal["modal-tital-label"]}>
          <h3
            onClick={goToFileModal}
            style={{ color: "#8B8B8B", cursor: "pointer" }}
          >
            Upload File
          </h3>
          <FaChevronRight
            style={{ verticalAlign: "sub", margin: "0px 0px 0px 0px" }}
          />
          <h3>Create Label</h3>
        </div>
        <div className={styleModal["modal-section"]}>
          <form className={styleModal["form-label"]} autoComplete="off">
            <label>Label</label>
            <input
              label="Label"
              type="text"
              name="label_name"
              placeholder="Label"
              id="input"
              onChange={handleChange}
              value={label_name}
            />
            <label>Pick Label Color</label>
            <Swatch
              colors={colors}
              color={label_color}
              rectProps={{
                children: <Point />,
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "10px",
                  width:"25px",
                  height:"25px"
                },
              }}
              onChange={(hsvColor) => {
                setLabelColor(hsvaToHex(hsvColor)); if(label_color.length > 0) {setError("")}
              }}
            />
            <div className={styleModal["modal-content"]}>
              <button className={styleModal["create-btn"]} onClick={createLabels}>
               {loading ? <BtnLoader/>: "Create Label"}
              </button>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateLabel;
