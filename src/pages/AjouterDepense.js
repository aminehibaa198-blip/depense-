
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

function AjouterDepense() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const depenses = useSelector(state => state.depenses);

    const depense = depenses.find(
        d => d.id === Number(id)
    );

    const [idForm, setId] = useState(depense ? depense.id : "");
    const [titre, setTitre] = useState(depense ? depense.titre : "");
    const [categorie, setCategorie] = useState(depense ? depense.categorie : "");
    const [montant, setMontant] = useState(depense ? depense.montant : "");
    const [date, setDate] = useState(depense ? depense.date : "");

    const ajouter = (e) => {
        e.preventDefault();

        const nouvelleDepense = {
            id: id ? Number(id) : Number(idForm),
            titre: titre,
            categorie: categorie,
            montant: Number(montant),
            date: date
        };

        if (id) {
            dispatch({
                type: "MODIFIER",
                payload: nouvelleDepense
            });
        } else {
            dispatch({
                type: "AJOUTER",
                payload: nouvelleDepense
            });
        }

        navigate("/liste");
    };

    return (
        <div style={{
            padding:"30px",
            backgroundColor:"#f5f5f5",
            minHeight:"85vh"
        }}>

            <form onSubmit={ajouter} style={{
                backgroundColor:"white",
                padding:"30px",
                borderRadius:"5px",
                maxWidth:"650px",
                margin:"auto"
            }}>

                <h1 style={{marginBottom:"20px"}}>
                    {id ? "Modifier une dépense" : "Ajouter une dépense"}
                </h1>

                <label>ID</label>
                <input
                    type="number"
                    value={idForm}
                    onChange={e => setId(e.target.value)}
                    readOnly={!!id}
                    required
                    style={inputStyle}
                />

                <label>Titre</label>
                <input
                    type="text"
                    value={titre}
                    onChange={e => setTitre(e.target.value)}
                    required
                    style={inputStyle}
                />

                <label>Catégorie</label>
                <select
                    value={categorie}
                    onChange={e => setCategorie(e.target.value)}
                    required
                    style={inputStyle}
                >
                    <option value="">Choisir une catégorie</option>
                    <option value="Alimentation">Alimentation</option>
                    <option value="Transport">Transport</option>
                    <option value="Factures">Factures</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Autre">Autre</option>
                </select>

                <label>Montant (DH)</label>
                <input
                    type="number"
                    value={montant}
                    onChange={e => setMontant(e.target.value)}
                    required
                    style={inputStyle}
                />

                <label>Date</label>
                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    required
                    style={inputStyle}
                />

                <button type="submit" style={{
                    backgroundColor:"#198754",
                    color:"white",
                    padding:"10px 20px",
                    border:"none",
                    borderRadius:"5px",
                    cursor:"pointer"
                }}>
                    {id ? "Modifier" : "Ajouter"}
                </button>

            </form>

        </div>
    );
}

const inputStyle = {
    display:"block",
    width:"100%",
    padding:"10px",
    marginTop:"8px",
    marginBottom:"18px",
    border:"1px solid #ccc",
    borderRadius:"5px",
    boxSizing:"border-box"
};

export default AjouterDepense;
