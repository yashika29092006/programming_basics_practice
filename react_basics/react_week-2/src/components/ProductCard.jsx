import React from "react";

function ProductCard(props) {
  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{props.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          ₹{props.price}
        </h6>
        <p className="card-text">{props.description}</p>
        <button className="btn btn-primary">Buy Now</button>
      </div>
    </div>
  );
}

export default ProductCard;
