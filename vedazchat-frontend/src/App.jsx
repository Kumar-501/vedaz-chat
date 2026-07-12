import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import ChatPage from "./pages/ChatPage/ChatPage";

function App() {

  const username = localStorage.getItem("username");

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/chat"
          element={
            username ? (
              <ChatPage />
            ) : (
              <Navigate to="/" />
            )
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;