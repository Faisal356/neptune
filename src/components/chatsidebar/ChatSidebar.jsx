import { useContext, useEffect, useState } from "react";
import styles from "../chatsidebar/chatsidebar.module.css";
import ChatContext from "../../context/Chat/ChatContext";
import { v4 as uuidv4 } from "uuid";
import ChatService from "../../services/ChatService";
import UserContext from "../../context/UserContext";
import { Link } from "react-router-dom";
import { BsChatDots, BsTrash } from "react-icons/bs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ArrowBack } from "@mui/icons-material";
import { FiEdit } from "react-icons/fi";
import BtnLoader from "../Loader/BtnLoader";
import { GoSidebarExpand } from "react-icons/go";

export default function ChatSidebar() {
  const {
    dispatch,
    state: { userSessions, chatLoader, chatSessionId, chatSidebar,chatAreOpen, isChatSidebarVisibleIcon },
  } = useContext(ChatContext);
  const [loading, setLoading] = useState({});
  const {
    user
  } = useContext(UserContext);

  const user_id = user?.user_id;

  const newSession = () => {
    dispatch({ type: "chatSessionId", payload: uuidv4().replace(/-/g, "") });
    dispatch({ type: "chatHistory", payload: "" });
    dispatch({ type: "ratings", payload: "" });
    dispatch({ type: "voicePlatformOpen", payload: false });
    dispatch({ type: "chatAreaOpen", payload: false });
    dispatch({ type: "messagePlatformOpen", payload: true });
  };

  useEffect(() => {
    user_id && getUserSessions(user_id);
  }, []);

  const roleType = localStorage.getItem("role-type");

  const deleteSession = (item) => {
    setLoading((prev) => ({ ...prev, [item]: true }));
    ChatService.deleteSession(item)
      .then((response) => {
        toast(response.data.msg);
        setLoading((prev) => ({ ...prev, [item]: false }));
        getUserSessions(user_id);
        dispatch({
          type: "chatSessionId",
          payload: uuidv4().replace(/-/g, ""),
        });
        dispatch({
          type: "chatHistory",
          payload: "",
        });
      })
      .catch((error) => {
        setLoading((prev) => ({ ...prev, [item]: false }));
      });
  };

  const getUserSessions = (user_id) => {
    dispatch({ type: "chatLoader", payload: true });
    ChatService.getUserSessions(user_id)
      .then((response) => {
        if (response.data.status === 200) {
          dispatch({
            type: "userSessions",
            payload: response.data.data.sort(
              (a, b) => new Date(b.created) - new Date(a.created)
            ),
          });
          dispatch({ type: "voicePlatformOpen", payload: false });
          dispatch({ type: "chatHistory", payload: "" });
          dispatch({ type: "chatLoader", payload: false });
        }
      })
      .catch((error) => {
        dispatch({ type: "chatLoader", payload: false });
      });
  };

  const sessionLoad = (item) => {
    dispatch({ type: "chatLoader", payload: true });
    dispatch({ type: "chatSessionId", payload: item });
    dispatch({ type: "voicePlatformOpen", payload: false });
    dispatch({ type: "chatAreaOpen", payload: false });
    dispatch({ type: "messagePlatformOpen", payload: true });
    ChatService.loadSession(item)
      .then((response) => {
        const combinedChatHistory = response.data.data;
        dispatch({ type: "chatHistory", payload: combinedChatHistory });
        dispatch({ type: "chatLoader", payload: false });
        // dispatch({ type: "messagePlatformOpen", payload: true });
      })
      .catch((error) => {
        dispatch({ type: "chatLoader", payload: false });
      });
  };

  const handleChatSidebarToggle = () => {
    dispatch({ type: "chatSidebar", payload: !chatSidebar });
  };


  const sidebarClass = chatSidebar
    ? styles.chatSidebarOpenWidth
    : styles.chatSidebarClosedWidth;

    const goToMainHead = () => {
      dispatch({ type: "voicePlatformOpen", payload: false });
      dispatch({ type: "chatAreaOpen", payload: true });
      dispatch({ type: "messagePlatformOpen", payload: false });
    }

  return (
    <>
      <div className={`${styles.chatsidebar} ${sidebarClass}`}>
        <>
          <div className={styles.flexContainer}>
            <div className={styles.upperIcon}>
              <div onClick={handleChatSidebarToggle}>
                <GoSidebarExpand />
              </div>
              {chatSidebar && (
                <div onClick={newSession}>
                  <FiEdit />
                </div>
              )}
            </div>
            {chatSidebar && (
              <div className={styles.midIconHead} onClick={goToMainHead}>
                <ArrowBack />
                <span>Agent Services</span>
              </div>
            )}
          </div>
        </>

        {!chatLoader && chatSidebar && (
          <div className={styles.dividerContainer}>
            <div className={styles.recentText}>Recent</div>
            <div className={styles.divider}></div>
          </div>
        )}

        {chatSidebar && (
          <div className={styles.prompts}>
            {!chatLoader
              ? userSessions?.map((item, index) => (
                <div
                  key={index + 1}
                  onClick={() => {
                    chatSessionId !== item.session_id &&
                      sessionLoad(item?.session_id);
                    isChatSidebarVisibleIcon && handleChatSidebarToggle();
                  }}
                  className={`${styles["prompt-list"]} ${chatSessionId === item?.session_id
                    ? styles.activeSession
                    : ""
                    }`}
                >
                  <span>
                    <BsChatDots />
                    {item?.session_id?.slice(0, 22)}
                  </span>
                  {loading[item?.session_id] ? (
                    <p>
                      <BtnLoader color="#549ef7" />
                    </p>
                  ) : (
                    <div onClick={() => deleteSession(item?.session_id)}>
                      <BsTrash className={styles["prompt-icon"]} />
                    </div>
                  )}
                </div>
              ))
              : new Array(10)
                .fill(null)
                .map((item, index) => (
                  <div
                    key={index + 1}
                    className={styles.itemPlaceholder}
                  ></div>
                ))}
          </div>
        )}
      </div>
    </>
  );
}
