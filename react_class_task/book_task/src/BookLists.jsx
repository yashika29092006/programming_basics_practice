import React, { useState } from "react";
import './App.css'
import { useNavigate } from "react-router-dom";

function BookLists({ name, poster, rating, summary ,BookId}) {
    const [like, setLike] = useState(0);
    const [disLike, setDisLike] = useState(0);

    // const handleClick =()=>{
    //     setLike(like + 1)

    // }
    const navigate = useNavigate();

    const handleNavigate = ( id) => {
        console.log(id);
        navigate(`/books/${id}`)
  }
  
  const handleEdit = (id) => {
    navigate(`books/${id}`)
  }
  return (
      <div className="card">
      <img className="image" src={poster} alt={name} />

      <div className="header">
              <h2>{name}-{BookId}</h2>
        <p>{rating}</p>
      </div>

      <div className="footer">
        <p>{summary}</p>
        <div className="feature">
          <div className="buttons">
            <button className="btn" onClick={()=>handleNavigate(BookId)}>View Book</button>
          </div>
          <div className="wish">
            <button onClick={() => setLike(like + 1)} className="like">
              Like {like}
            </button>
            <button onClick={() => setDisLike(disLike + 1)}  className="dislike">
              Dislike {disLike}
            </button>
            <button onClick={()=>handleEdit(BookId)} className="sumbit">Edit Book</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookLists;
