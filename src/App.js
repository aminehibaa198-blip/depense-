
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ListeDepenses from "./pages/ListeDepenses";
import AjouterDepense from "./pages/AjouterDepense";

function App() {

    return (
        <BrowserRouter>

            <div style={{minHeight:"100vh", backgroundColor:"#f5f5f5"}}>

                <nav style={{
                    backgroundColor:"#222",
                    padding:"20px",
                    display:"flex",
                    justifyContent:"center",
                    gap:"40px"
                }}>


                    <Link to="/liste" style={linkStyle}>
                        Liste dépenses
                    </Link>

                    <Link to="/ajouterdepenses" style={linkStyle}>
                        Ajouter dépenses
                    </Link>

                </nav>

                <Routes>
                    <Route path="/liste" element={<ListeDepenses />} />
                    <Route path="/ajouterdepenses" element={<AjouterDepense />} />
                    <Route path="/modifier/:id" element={<AjouterDepense />} />
                </Routes>

            </div>

        </BrowserRouter>
    );
}

const linkStyle = {
    color:"white",
    textDecoration:"none",
    fontWeight:"bold"
};

export default App;
