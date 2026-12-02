
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function ListeDepenses() {

    const depenses = useSelector(state => state.depenses);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const total = depenses.reduce(
        (somme, d) => somme + d.montant,
        0
    );

    const supprimer = (id) => {

        dispatch({
            type:"SUPPRIMER",
            payload:id
        });

    };

    return (
        <div style={{padding:"30px"}}>

            <h1>Liste des dépenses</h1>

            <table style={{
                width:"100%",
                borderCollapse:"collapse",
                backgroundColor:"white",
                marginTop:"20px"
            }}>

                <thead>
                    <tr style={{
                        backgroundColor:"#222",
                        color:"white"
                    }}>
                        <th style={thStyle}>ID</th>
                        <th style={thStyle}>Titre</th>
                        <th style={thStyle}>Catégorie</th>
                        <th style={thStyle}>Montant</th>
                        <th style={thStyle}>Date</th>
                        <th style={thStyle}>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {depenses.map(d => (

                        <tr key={d.id}>

                            <td style={tdStyle}>{d.id}</td>
                            <td style={tdStyle}>{d.titre}</td>
                            <td style={tdStyle}>{d.categorie}</td>
                            <td style={tdStyle}>{d.montant} DH</td>
                            <td style={tdStyle}>{d.date}</td>

                            <td style={tdStyle}>

                                <button
                                    onClick={() => supprimer(d.id)}
                                    style={{
                                        backgroundColor:"#dc3545",
                                        color:"white",
                                        border:"none",
                                        padding:"8px 12px",
                                        borderRadius:"4px",
                                        cursor:"pointer",
                                        margin:"3px"
                                    }}>
                                    Supprimer
                                </button>

                                <button
                                    onClick={() => navigate("/modifier/" + d.id)}
                                    style={{
                                        backgroundColor:"#198754",
                                        color:"white",
                                        border:"none",
                                        padding:"8px 12px",
                                        borderRadius:"4px",
                                        cursor:"pointer",
                                        margin:"3px"
                                    }}>
                                    Modifier
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <h2 style={{marginTop:"20px"}}>
                Total des dépenses : <span style={{color:"#dc3545"}}>
                    {total} DH
                </span>
            </h2>

        </div>
    );
}

const thStyle = {
    padding:"12px",
    textAlign:"left"
};

const tdStyle = {
    padding:"12px",
    border:"1px solid #ccc"
};

export default ListeDepenses;
