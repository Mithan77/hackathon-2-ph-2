const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <h1>Welcome to the Todo App full Stack Application </h1>
      <p>Your secure, multi-user task management solution.</p>
      <div className="cta-buttons">
        <a href="/signup" className="btn btn-primary">Sign Up</a>
        <a href="/login" className="btn btn-secondary">Log In</a>
      </div>
      <div className="features">
        <h2>Features</h2>
        <ul>
          <li>Secure JWT-based authentication</li>
          <li>Multi-user support with data isolation</li>
          <li>Full CRUD operations for tasks</li>
          <li>Responsive design for all devices</li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;