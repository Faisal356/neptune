import React, { useReducer } from "react";
import CollectionContext from "./CollectionContext";

const initialState = {
  labels: null
};

const collectionReducer = (state, action) => {
  switch (action.type) {
    case "labels":
    {
      return {...state,labels:action.payload}
    }  
    default:
      return state;
  }
};

const CollectionProvider = ({ children }) => {
  const [state, dispatchConfig] = useReducer(collectionReducer, initialState);

  return (
    <CollectionContext.Provider value={{ state, dispatchConfig }}>
      {children}
    </CollectionContext.Provider>
  );
};

export default CollectionProvider;
