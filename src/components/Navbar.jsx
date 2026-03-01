import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">Blog App</Link>
    </nav>
  );
};

export default Navbar;
