import React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import styled, { css } from "styled-components";
import Navbar from "./components/Navbar";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Outlet,
    Navigate,
} from "react-router-dom";
import SignUp from "./pages/Signup";
import ForgotPage from "./pages/Signup/forgot";
import SdHome from "./pages/StudentHome";
import THome from "./pages/TeacherHome";
import Biodata from "./pages/Biodata";
import BiodataEdit from "./pages/Biodata/Edit";

const PrivateRoutes = () => {
    let auth = { 'token': false }
    return (
        auth.token ?
            <Outlet /> :
            <Navigate to="/Sign-Up" />
    )
}

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                {/* <Route element={<PrivateRoutes />}>
                    <Route element={<SdHome/>}
                        path="*" exact/>
                </Route>
                <Route path="/Sign-Up" element={<SignUp />} /> */}
                <Route path="/Home-Siswa" element={<SdHome />}/>
                <Route path="/Home-Teacher" element={<THome />}/>
                {/* <Route path="/sign-up/forgot" element={<ForgotPage />} /> */}
                {/* <Route path="/Home-Siswa/Biodata" element={<Biodata />} />
                <Route path="/Home-Siswa/Biodata/Edit" element={<BiodataEdit />} /> */}
            </Routes>
        </Router>
    );
}

export default App;