import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import UserProvider from './context/UserProvider';
import ChatProvider from './context/Chat/ChatProvider';
import CollectionProvider from './context/Config/CollectionProvider';
import AppLogout from './components/AutoLogout/AutoLogout';


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  // <React.StrictMode>
    <UserProvider><CollectionProvider><ChatProvider><AppLogout><App/></AppLogout></ChatProvider></CollectionProvider></UserProvider>
  // </React.StrictMode>
);

