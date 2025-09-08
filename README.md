# Login Form Fullstack Project

This is a fullstack authentication project built with React (Vite) for the frontend and Node.js + Express + MongoDB for the backend.

## Features
- User registration (name, email, phone, username, password)
- User login (username, password)
- JWT authentication
- Welcome page with personalized greeting
- Modern UI with reusable components

## Project Structure
```
react_project/
├── client/      # React frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       └── ...
├── server/      # Node.js backend
│   └── server.js
└── package.json
```

## Getting Started

### 1. Clone the repository
```
git clone https://github.com/your-username/your-repo-name.git
cd react_project
```

### 2. Install dependencies
- For frontend:
  ```
  cd client
  npm install
  ```
- For backend:
  ```
  cd ../server
  npm install
  ```

### 3. Start the servers
- Backend:
  ```
  node server.js
  ```
- Frontend (in a new terminal):
  ```
  cd client
  npm run dev
  ```

### 4. Open in browser
Go to [http://localhost:5173](http://localhost:5173)

## Customization
- Update MongoDB connection string in `server/server.js` if needed.
- Add environment variables as needed.

## License
MIT
