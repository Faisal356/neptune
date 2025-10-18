import { useEffect } from "react";
import styles from "../../components/sidebar/sidebar.module.css"
import { isAdminRole, isSuperRole } from "../../libs/Role";
import { Link, useLocation } from "react-router-dom";
import { MdDashboard, MdOutlineSupportAgent } from "react-icons/md";
import { BsArchive, BsBoxArrowInLeft, BsBuilding, BsCardText, BsFileEarmarkText, BsGear, BsPeople } from "react-icons/bs";
import { ArrowBack, ArrowForward, ChatBubbleOutlineSharp } from "@mui/icons-material";

export default function Sidebar({
  handleSidebarToggle,
  onLinkClick,
  sidebar,
}) {

  useEffect(() => {
    let ul = document.querySelector("#sidebar");
    ul.addEventListener("click", (e) => {
      if (e.target.tagName === "LI") {
        onLinkClick();
      }
    });
  }, []);

  const sidebarClass = sidebar
    ? styles.sidebarOpenWidth
    : styles.sidebarClosedWidth;

  const location = useLocation();  

  return (
    <div className={`${styles.sidebar} ${sidebarClass}`}>
      {/* {isSidebarVisibleIcon && (
        <div
          onClick={handleSidebarToggle}
          className={styles.sidebarToggleStyle}
        >
          <CrossIcon />
        </div>
      )} */}
      <ul className={styles.sidebarList} id="sidebar">
        <Link to="/dashboard"><div className={styles.dashboardList}><MdDashboard/><span>Dashboard</span></div></Link>
        <div
          className={styles.sidebarToggleCollapse}
          onClick={handleSidebarToggle}
        >
          {sidebar ? <ArrowBack/> : <ArrowForward/>}
        </div>
        {(isAdminRole || isSuperRole) && (
          <>
            <Link to="/chat">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/chat" ? styles.active : ""
                }`}
              >
                <MdOutlineSupportAgent />
                <span className={styles.sidebarListItemText}>
                  Agent Services
                </span>
              </li>
            </Link>

            <Link to="/home">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/home" ? styles.active : ""
                }`}
              >
                <BsPeople />
                <span className={styles.sidebarListItemText}>
                  User Management
                </span>
              </li>
            </Link>

            <Link to="/roleandpermission">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/roleandpermission"
                    ? styles.active
                    : ""
                }`}
              >
                <BsBoxArrowInLeft />
                <span className={styles.sidebarListItemText}>
                  Role & Permission
                </span>
              </li>
            </Link>

            <Link to="/labelmanagment">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/labelmanagment" ? styles.active : ""
                }`}
              >
                <BsFileEarmarkText />
                <span className={styles.sidebarListItemText}>
                  File Collections
                </span>
              </li>
            </Link>

            <Link to="/organizationmanagement">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/organizationmanagement"
                    ? styles.active
                    : ""
                }`}
              >
                <BsBuilding />
                <span className={styles.sidebarListItemText}>
                  Organization Management
                </span>
              </li>
            </Link>

            <Link to="/subscription">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/subscription" ? styles.active : ""
                }`}
              >
                <BsArchive />
                <span className={styles.sidebarListItemText}>
                  Subscription Management
                </span>
              </li>
            </Link>

            <Link to="/prompts">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/prompts" ? styles.active : ""
                }`}
              >
                <BsCardText />
                <span className={styles.sidebarListItemText}>Prompts</span>
              </li>
            </Link>

            <Link to="/agents">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/agents" ? styles.active : ""
                }`}
              >
                <ChatBubbleOutlineSharp />
                <span className={styles.sidebarListItemText}>Agents</span>
              </li>
            </Link>

            <Link to="/settings">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/settings" ? styles.active : ""
                }`}
              >
                <BsGear />
                <span className={styles.sidebarListItemText}>Settings</span>
              </li>
            </Link>
          </>
        )}

        {!isAdminRole && !isSuperRole && (
          <>
            <Link to="/chat">
              <li
                className={`${styles.sidebarListItem} ${
                  location.pathname === "/chat" ? styles.active : ""
                }`}
              >
                <MdOutlineSupportAgent />
                <span className={styles.sidebarListItemText}>
                  Agent Services
                </span>
              </li>
            </Link>
          </>
        )}
      </ul>
    </div>
  );
}
