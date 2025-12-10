import React from "react";

function Cards({ item, Book }) {
  const data = item || Book;
  
  if (!data) {
    return null;
  }

  const title = data.title || data.name;
  
  return (
    <div className="card bg-base-100 shadow-lg rounded-xl mx-3">
      <figure>
        <img
          src={data.image}
          alt={title}
          className="w-full h-48 object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">
          {title}
          <div className="badge badge-secondary">{data.category}</div>
        </h2>

        <p className="text-sm text-gray-600">
          {data.description}
        </p>

        <div className="card-actions justify-end">
          <div className="badge badge-outline">${data.price}</div>
          <div className="badge badge-outline hover:bg-pink-500 hover:text-white cursor-pointer">Buy Now</div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
