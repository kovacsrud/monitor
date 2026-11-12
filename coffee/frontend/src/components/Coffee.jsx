import { useNavigate } from "react-router-dom"
import { useState } from "react";
import Modal from "./Modal";
import Modal2 from "./Modal2";

function Coffee({ coffee,getCoffees }) {

  const navigate = useNavigate();

  const [isDelete,setIsDelete]=useState(false);
  const [isModify,setIsModify]=useState(false);

  const openDelete=()=>{
      setIsDelete(true);
    }

    const closeDelete=()=>{
      setIsDelete(false);
    }

    const openModify=()=>{
      setIsModify(true);
    }

    const closeModify=()=>{
      setIsModify(false);
    }

  const modositas = (coffee) => {
    navigate("/coffeeform", { state: { coffee } });
  }

  const torles = (coffee) => {
    fetch(`http://localhost:3000/coffees/${coffee.id}`, {
      method: "DELETE"
    })
      .then(res => res.text())
      .then(valasz =>{ alert(valasz);setIsDelete(false);getCoffees();navigate("/coffees")})
      .catch(err => alert(err));
  }

  return (
    <div className="card w-96 bg-blue-200 card-md shadow-sm m-2">
       {
        isModify && (<Modal2 title="Módosítás" body="Biztosan Módosítja?" commitFunction={()=>modositas(coffee)} closeFunction={closeModify} />)
      }
       {
        isDelete && (<Modal2 title="Törlés" body="Biztosan törli?" commitFunction={()=>torles(coffee)} closeFunction={closeDelete} />)
      }
      <div className="card-body">
        <h2 className="card-title">{coffee.name}</h2>
        <p>Roast:{coffee.roast}</p>
        <p>Price:{coffee.price}</p>
        <div className="justify-end card-actions">
          <button onClick={openModify} className="btn btn-primary">Módosítás</button>
          <button onClick={openDelete} className="btn btn-primary">Törlés</button>
        </div>
      </div>
    </div>
  )
}

export default Coffee