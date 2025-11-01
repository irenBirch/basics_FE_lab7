import React from "react";

function GoodsCard({ name, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} width="200" />
      <h4>{name}</h4>
      <p>Ціна: {price} грн</p>
    </div>
  );
}

export default GoodsCard;
