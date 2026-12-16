import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div className="card">
      {item.poster && (
        <img
          src={item.poster}
          alt={item.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}

      <div>
        <h3>{item.name}</h3>
        <p>Category : {item.category}</p>
        <p>Year : {item.year}</p>
        <p>Rating : {item.rating}</p>
      </div>

      <Link to={`/items/${item.id}`}>View Details</Link>
    </div>
  );
}

export default ItemCard;