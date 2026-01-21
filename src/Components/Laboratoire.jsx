import "../App.css";
import { useEffect, useState } from "react";

export function Laboratoire() {
  const [chercheurs, setChercheurs] = useState([]);
  useEffect(() => {
    fetch("http://127.0.0.1:5000/laboratoires")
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
        <h1 className="content-title">Les Laboratoires</h1>
        <button type="button" className="green-btn" onClick="">
          Ajouter
        </button>
      </div>
      <table className="containt-table">
        <thead>
          <tr>
            <th>#</th>
            <th>nom</th>
            <th>adresse</th>
            <th>domaine</th>
            <th>directeur</th>
            <th>university</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {chercheurs.map((cher) => (
            <tr key={cher.id}>
              <td>{cher.id_chercheur}</td>
              <td>{cher.nom}</td>
              <td>{cher.adresse}</td>
              <td>{cher.domaine}</td>
              <td>{cher.directeur}</td>
              <td>{cher.university}</td>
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
