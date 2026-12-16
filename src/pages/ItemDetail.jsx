import { useParams, Link } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const movie = items.find((item) => String(item.id) === id);

  if (!movie) {
    return (
      <div>
        <h2>Movie not found</h2>
        <Link to="/items">Back to Movies</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{movie.name}</h1>
      <p>Category: {movie.category}</p>
      <p>Year: {movie.year}</p>
      <p>Rating: {movie.rating}</p>
      <Link to="/items">Back to Movies</Link>
    </div>
  );
}

export default ItemDetail;