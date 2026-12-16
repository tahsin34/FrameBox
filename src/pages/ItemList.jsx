import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function Items() {
  const [searchText, setSearchText] = useState("");
  
  const filteredItems = items.filter((movie) => {
    const query = searchText.toLowerCase();
    const movieName = movie.name.toLowerCase();
    const movieCategory = movie.category.toLowerCase();
    return movieName.includes(query) || movieCategory.includes(query);
  });

  let content;
if (filteredItems.length === 0) {
  content = <p>Nothing found</p>;
} else {
  content = (
    <div className="card-grid">
      {filteredItems.map((movie) => (
        <ItemCard key={movie.id} item={movie} />
      ))}
    </div>
  );
}

  return (
    <div>
      <h1>Movies</h1>
      <input
        type="text"
        placeholder="Search by movie name or category..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <p>
        Showing {filteredItems.length} of {items.length}
      </p>
      <div>{content}</div>
    </div>
  );
}

export default Items;