import { items } from "../data/items";
function Home() {
  return (
    <div className="home-container">
      <h1 className="brand-text">
        Frame<span className="brand-red">Box</span>
      </h1>

      <p className="hero-subtitle">
        Your personal space to organize, browse, and revisit your favorite
        movies—sorted effortlessly by genre, release year, and rating.
      </p>
      <p className="movie-count">Total Movies in Collection: {items.length}</p>

      <div className="home-features">
        <div className="feature-item">
          <h3>Quick Search</h3>
          <p>Find any film instantly by title or genre.</p>
        </div>

        <div className="feature-item">
          <h3>Sorted & Clean</h3>
          <p>Browse movies by release year and ratings.</p>
        </div>

        <div className="feature-item">
          <h3>Full Details</h3>
          <p>View cast, synopsis, and key highlights.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
