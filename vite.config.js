import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr';

export default defineConfig({
    // depending on your application, base can also be "/"
    plugins: [react(), svgr({
        svgrOptions: {
            icon: true, // Optional: Use <svg {...props} /> for all icons
        },
    }),
    ],
    "rules": {
        "react/no-danger": "warn",
        "react/no-unknown-property": "error",
        "react/self-closing-comp": "error",
        "react/no-invalid-html-attribute": "error"
    },
    server: {
        // this ensures that the browser opens upon server start
        open: false,
        // this sets a default port to 3000  
        port: 3000,
        host: '0.0.0.0'
    },

    "@emotion/react": "^11.11.1",
    "@emotion/styled": "^11.11.0",
    "@material-ui/core": "^4.12.4",
    "@material-ui/icons": "^4.11.3",
    "@mui/icons-material": "^5.14.8",
    "@mui/material": "^5.14.8",
})