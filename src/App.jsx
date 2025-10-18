import styles from "./app.module.css";
import { Outlet, RouterProvider, createBrowserRouter } from "react-router-dom";
import Login from "./pages/auth/Login";
import Topbar from "./components/topbar/Topbar";
import Sidebar from "./components/sidebar/Sidebar";
import AuthRedirect from "./components/routes/AuthRedirect";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Home from "./pages/home/Home";
import RoleAndPermission from "./pages/role/RoleAndPermission";
import RoleDetails from "./pages/role/RoleDetails";
import FileManagment from "./pages/filemanagment/FileManagment";
import OrganizationManagement from "./pages/organization/OrganizationManagement";
import OrganizationDetail from "./pages/organization/OrganizationDetail";
import Chat from "./pages/chat/Chat";
import ChatSidebar from "./components/chatsidebar/ChatSidebar";
import Configuration from "./pages/configurations/Configuration";
import Prompt from "./pages/prompts/Prompt";
import Subscription from "./pages/subscription/Subscription";
import SubscriptionDetial from "./pages/subscription/SubscriptionDetial";
import PromptDetail from "./pages/prompts/PromptDetail";
import LabelManagment from "./pages/filemanagment/LabelManagement";
import Plan from "./pages/plans/Plan";
import { useContext, useEffect, useState } from "react";
import Setting from "./pages/settings/Setting";
import SettingtDetail from "./pages/settings/SettingDetail";
import VerifyOTP from "./pages/auth/VerifyOTP";
import Agent from "./pages/agents/Agent";
import AgentDetail from "./pages/agents/AgentDetail";
import UpdateProfile from "./pages/user-setting/UpdateProfile";
import useDisableDefaultSelectOption from "./hooks/useDisableDefaultSelectOption";
import Dashboard from "./pages/Dashboard/Dashboard";
import ChatContext from "./context/Chat/ChatContext";

const Layout = () => {
  const [isSidebarVisibleIcon, setSidebarVisibleIcon] = useState(false);
  const [sidebar, setSidebar] = useState(true);
  useDisableDefaultSelectOption();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleSidebarToggle = () => {
    setSidebar(!sidebar);
  };
  let sidebarClass;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1200) {
        setSidebarVisibleIcon(true);
        setSidebar(false);
        sidebarClass = styles.sidebarOpen;
      } else {
        setSidebarVisibleIcon(false);
        setSidebar(true);
        sidebarClass = styles.sidebarClosed;
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLinkClick = () => {
    if (isSidebarVisibleIcon) {
      setSidebar(false);
    }
  };

  sidebarClass = sidebar ? styles.sidebarClosed : styles.sidebarOpen;

  return (
    <>
      <Topbar
        isSidebarVisibleIcon={isSidebarVisibleIcon}
        handleSidebarToggle={handleSidebarToggle}
      />
      <div className={styles.container}>
        <Sidebar
          isSidebarVisibleIcon={isSidebarVisibleIcon}
          handleSidebarToggle={handleSidebarToggle}
          setSidebar={setSidebar}
          sidebar={sidebar}
          onLinkClick={handleLinkClick}
        />
        <div className={`${styles.otherpage} ${sidebarClass}`}>
          <Outlet />
        </div>
      </div>
    </>
  );
};
const LayoutWithOutSidebar = () => {
  return (
    <>
      <Topbar />
      <Outlet />
    </>
  );
};

const ChatLayout = () => {

  const {dispatch} = useContext(ChatContext);

  let sidebarClass = "";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1200) {
        dispatch({type:"isChatSidebarVisibleIcon",payload:true});
        dispatch({type:"chatSidebar",payload:false});
        sidebarClass = styles.chatSidebarOpenWidth;
      } else {
        dispatch({type:"isChatSidebarVisibleIcon",payload:false});
        dispatch({type:"chatSidebar",payload:true});
        sidebarClass = styles.chatSidebarClosedWidth;
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Topbar/>
      <div className={styles.container}>
        <ChatSidebar/>
        <div className={`${styles.otherpageChat} ${sidebarClass}`}>
          <Outlet />
        </div>
      </div>
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRedirect>
        <Login />
      </AuthRedirect>
    ),
  },
  {
    path: "/verify-otp",
    element: (
      <AuthRedirect>
        <VerifyOTP />
      </AuthRedirect>
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <LayoutWithOutSidebar />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "plans",
        element: <Plan />,
      },
      {
        path: "update-profile",
        element: <UpdateProfile />,
      },
    ],
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <ChatLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "chat",
        element: <Chat />,
      },
    ],
  },
  {
    path: "/",
    element: (
      // <ProtectedRoute>
        <Layout />
      // </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "roleandpermission",
        element: <RoleAndPermission />,
      },
      {
        path: "roledtl",
        element: <RoleDetails />,
      },
      {
        path: "organizationdtl",
        element: <OrganizationDetail />,
      },
      {
        path: "subscriptiondtl",
        element: <SubscriptionDetial />,
      },
      {
        path: "organizationmanagement",
        element: <OrganizationManagement />,
      },
      {
        path: "filemanagement/:label/files",
        element: <FileManagment />,
      },
      {
        path: "labelmanagment",
        element: <LabelManagment />,
      },
      {
        path: "organizationdetl",
        element: <OrganizationDetail />,
      },
      {
        path: "promptdtl",
        element: <PromptDetail />,
      },
      {
        path: "configurations",
        element: <Configuration />,
      },
      {
        path: "prompts",
        element: <Prompt />,
      },
      {},
      {
        path: "subscription",
        element: <Subscription />,
      },
      {
        path: "agents",
        element: <Agent />,
      },
      {
        path: "agentdetl",
        element: <AgentDetail />,
      },
      {
        path: "settings",
        element: <Setting />,
      },
      {
        path: "settingdetl",
        element: <SettingtDetail />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;