import React from "react";
import Navbar from "./components/Navbar";
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import StudentHome from "./pages/StudentHome";
import SignUp from "./pages/signup";
import ForgotPage from "./pages/forgot";
import SdHome from "./pages/StudentHome";

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route exact path="/" element={<StudentHome />} />
                <Route
                    path="/sign-up"
                    element={<SignUp />}
                />
                <Route
                    path="/home-siswa"
                    element={<SdHome />}
                />
                <Route
                    path="/ForgotPage"
                    element={<ForgotPage />}
                />
            </Routes>
        </Router>
    );
}

export default App;