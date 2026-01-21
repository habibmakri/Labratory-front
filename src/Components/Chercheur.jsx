import "../App.css";
import { useEffect, useState } from "react";

export function Chercheur() {
  const [chercheurs, setChercheurs] = useState([]);
  useEffect(() => {
    fetch("http://127.0.0.1:5000/chercheurs")
      .then((res) => res.json())
      .then((data) => {
        setChercheurs(data);
        console.log(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <div className="title-container">
        <h1 className="content-title">Les Chercheurs</h1>
        <button type="button" className="green-btn" onClick="">
          Ajouter
        </button>
      </div>
      <table className="containt-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Spécialité</th>
            <th>E-mail</th>
            <th>Laboratoire</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {chercheurs.map((cher) => (
            <tr key={cher.id_chercheur}>
              <td>{cher.id_chercheur}</td>
              <td>{cher.nom}</td>
              <td>{cher.prenom}</td>
              <td>{cher.specialite}</td>
              <td>{cher.email}</td>
              <td>{cher.laboratoire}</td>
              <td>
                <button type="button" className="yellow-btn" onClick="">
                  modifier
                </button>
                <button type="button" className="red-btn" onClick="">
                  supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
