import React, { useReducer } from "react";
import ChatContext from "./ChatContext";

const initialState = {
  chatHistory:[],
  userSessions:[],
  chatLoader:false,
  chatSessionId:null,
  ratings:[],
  messagePlatformOpen:false,
  voicePlatformOpen:false,
  chatAreaOpen:true,
  chatSidebar:true,
  isChatSidebarVisibleIcon:false
  // activeSession:null
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case "chatHistory":{
      return {...state,chatHistory:action.payload}
    } 
    case "chatLoader":{
      return {...state,chatLoader:action.payload}
    }
    case "userSessions":{
      return {...state,userSessions:action.payload}
    } 
    case "chatSessionId":{
      return {...state,chatSessionId:action.payload}
    }
    case "ratings":{
      return {
        ...state,ratings:action.payload
      }
    } 
    case "messagePlatformOpen":{
      return {
        ...state,messagePlatformOpen:action.payload
      }
    } 
    case "voicePlatformOpen":{
      return {
        ...state,voicePlatformOpen:action.payload
      }
    } 
    case "chatAreaOpen":{
      return {
        ...state,chatAreaOpen:action.payload
      }
    } 
    case "chatSidebar":{
      return {
        ...state,chatSidebar:action.payload
      }
    } 
    case "isChatSidebarVisibleIcon":{
      return {
        ...state,isChatSidebarVisibleIcon:action.payload
      }
    } 
    // case "activeSession":{
    //   return {
    //     ...state,activeSession:action.payload
    //   }
    // }
    default:
      return state;
  }
};

const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;
