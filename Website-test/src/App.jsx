import React from "react";
import Navbar from "./components/Navbar";
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import SignUp from "./pages/Signup";
import ForgotPage from "./pages/Signup/forgot";
import SdHome from "./pages/StudentHome";
import Biodata from "./pages/Biodata";
import BiodataEdit from "./pages/Biodata/Edit";

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/Sign-Up" element={<SignUp />} />
                <Route path="/Home-Siswa" element={<SdHome />} />
                <Route path="/sign-up/forgot" element={<ForgotPage />} />
                {/* <Route path="/Home-Siswa/Biodata" element={<Biodata />} />
                <Route path="/Home-Siswa/Biodata/Edit" element={<BiodataEdit />} /> */}
            </Routes>
        </Router>
    );
}

export default App;