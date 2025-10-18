import { useContext, useEffect, useState } from "react";
import styles from "../configurations/configuration.module.css";
import { FaHammer } from "react-icons/fa6";
import { FaTemperatureFull } from "react-icons/fa6";
import { IoStatsChartSharp } from "react-icons/io5";
import { LuSkull } from "react-icons/lu";
import ConfigService from "../../services/ConfigService";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import CollectionContext from "../../context/Config/CollectionContext";


export default function Configuration() {

  const {state,dispatchConfig} = useContext(CollectionContext);
  const [loading,setLoading] = useState({
    get:false,
    create:false
  });

  const [config,setConfig] = useState({
    temperature:0.5,
    token_size:500.00,
    model_name:""
  })

  const handleTemperatureChange = (e) => {
    setConfig((prev)=>({...prev,temperature:parseFloat(e.target.value).toFixed(2)}));
  };

  const handleTokenChange = (e) => {
    setConfig((prev)=>({...prev,token_size:parseFloat(e.target.value).toFixed(2)}));
  };

  const handleModel = (e) => {
    setConfig((prev)=>({...prev,model_name:e.target.value}));
  };

  const saveConfig = () => {
    setLoading(prev => ({ ...prev, create: true }));
    if(Object.keys(state.config).length === 0 || state.config === null){
    ConfigService.saveConfig(config).then((response)=>{
      if(response.data.status === 200){
        dispatchConfig({type:'config',payload:response.data.data})
      }
      setLoading(prev => ({ ...prev, create: false }));
    }).catch((error)=>{
      setLoading(prev => ({ ...prev, create: false }));
    })
  }else{
    setLoading(prev => ({ ...prev, create: true }));
    ConfigService.updateConfig(config,state.config.config_id).then((response)=>{
      if(response.data.status === 200){
        dispatchConfig({type:'config',payload:response.data.data})
      }
      setLoading(prev => ({ ...prev, create: false }));
    }).catch((error)=>{
      setLoading(prev => ({ ...prev, create: false }));
    })
  }
  }

  useEffect(()=>{
    const getConfig = () => {
      setLoading(prev => ({ ...prev, get: true }));
      ConfigService.getConfig().then((response)=>{
        if(response.data.status === 200){
          dispatchConfig({type:'config',payload:response.data.data})
          setConfig(
            {
              temperature:response.data.data.temperature,
              token_size:response.data.data.token_size,
              model_name:response.data.data.model
            }
          )
        }
        setLoading(prev => ({ ...prev, get: false }));
      }).catch((error)=>{
        setLoading(prev => ({ ...prev, get: false }));
      })
    }
    getConfig();
  },[])


  return (
    <>
    <div className={styles.configurations}>
      <div className={styles["config-model"]}>
        <h2>Model Parameters</h2> <FaHammer className={styles["model-icon"]} />
      </div>
      <div className={styles["temperature-section"]}>
        <span className={styles["temperature"]}>
          Temperature <FaTemperatureFull />
        </span>
        <div className={styles["temperature-value"]}>
          <span>{config.temperature}</span>
        </div>
        <div className={styles.range}>
          <input
            type="range"
            step={0.1}
            min={0.0}
            max={1.0}
            name="temperature"
            value={config.temperature}
            onChange={handleTemperatureChange}
          />
        </div>
        <div className={styles["temperature-output"]}>
          <span>0.00</span>
          <span>1.00</span>
        </div>
      </div>
      <div className={styles["token-section"]}>
        <span className={styles.token}>
          Token Size <IoStatsChartSharp />
        </span>
        <div className={styles["token-value"]}>
          <span>{config.token_size}</span>
        </div>
        <div className="range mt-1">
          <input
            type="range"
            step={10.00}
            min={0.00}
            max={1000.00}
            name="token_size"
            value={config.token_size}
            onChange={handleTokenChange}
          />
        </div>
        <div className={styles["token-output"]}>
          <span>0.00</span>
          <span>1000.00</span>
        </div>
      </div>
      <div className={styles["model-select"]}>
        <span className={styles["model-head"]}>
          Model <LuSkull />
        </span>
        <select className={styles["model-values"]} name="model" onChange={handleModel}>
          {!config.model_name &&<option value="-1">Please Select Model</option>}
          <option value={config.model_name}>{config.model_name}</option>
          {config.model_name !== 'gpt-3.5-turbo' && <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>}
          {config.model_name !== 'gpt-4' &&<option value="gpt-4">gpt-4</option>}
        </select>
      </div>
      <div className={styles["apply-model"]}>
        <span>Press save to apply the settings</span>
        <button type="submit" disabled={!config.temperature && config.token_size && config.model_name} onClick={saveConfig}>{loading.create ? "Loading...":"Save"}</button>
        {loading.get && <h2>Loading...</h2>}
      </div>
    </div>
    <ToastContainer/>
    </>
  ); 
}
