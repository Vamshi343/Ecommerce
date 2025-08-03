// src/Components/CategoryCard.jsx
import React from "react";

function CategoryCard({ categoryName, onClick }) {
  const imagePath = `/assets/categories/${categoryName.toLowerCase()}.jpg`;

  return (
    <div
      className="text-center mx-2"
      style={{ width: 90, cursor: "pointer" }}
      onClick={() => onClick(categoryName)}
    >
      <img
        src={imagePath}
        alt={categoryName}
        className="img-fluid rounded-circle border shadow"
        style={{ width: 60, height: 60, objectFit: "cover" }}
      />
      <small className="d-block mt-1">{categoryName}</small>
    </div>
  );
}

export default CategoryCard;
