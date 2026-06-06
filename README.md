# Easy Upload Server

A simple Node.js upload server for local network use.

## Features

- Creates `movies` and `series` folders automatically on first run
- Simple one-page web UI
- Upload one or more files to either folder
- No login or editing, only uploads
- Accessible from any device on the same network

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open the app in a browser:

```bash
http://<your-imac-ip>:3000
```

Replace `<your-imac-ip>` with the local network IP address of the Intel iMac.

## Notes

- Uploaded files go to the `movies` or `series` folder in the project directory.
- The server listens on `0.0.0.0` so other devices on the same LAN can access it.
