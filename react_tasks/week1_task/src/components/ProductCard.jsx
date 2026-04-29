function ProductCard({ product }) {
  return (
    <div
      style={{width: "250px",border: "1px solid gray",borderRadius: "15px",padding: "15px",textAlign: "center",}}>
      <img src={product.image} alt={product.name} style={{width: "100%",height: "180px",objectFit: "cover",borderRadius: "10px",}}/>
      <h2>{product.name}</h2>
      <p>{product.price}</p>
    </div>
  );
}

export default ProductCard;


