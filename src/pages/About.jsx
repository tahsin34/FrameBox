function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">
          About Frame<span>Box</span>
        </h1>

        <p className="about-description">
          FrameBox is a personal movie collection web app built to easily
          organize, browse, and search your favorite films. I chose this topic
          because movies are simple to sort by genre, release year, and rating,
          making the app fun and practical to explore.
        </p>

        <div className="about-details">
          <div className="detail-row">
            <span className="detail-label">Developed By</span>
            <span className="detail-value">Mohammed Abu Tahsin</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Student ID</span>
            <span className="detail-value highlight">C253049</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Project Topic</span>
            <span className="detail-value">My Movies Collection</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

