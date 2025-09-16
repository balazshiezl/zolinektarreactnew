import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useContext(AuthContext);
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();      // törli a tokeneket
    clearCart();   // üríti a kosarat is
    setMenuOpen(false);
    navigate("/"); // vissza főoldalra
  };

  return (
    <nav className="bg-green-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">ZoliNektár</Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-6 items-center">
          <li><Link to="/">Főoldal</Link></li>
          <li><Link to="/about">Rólunk</Link></li>
          <li><Link to="/products">Termékek</Link></li>
          <li><Link to="/contact">Kapcsolat</Link></li>
          {isAdmin && <li><Link to="/admin">Admin</Link></li>}

          <li>
            <Link to="/cart" className="relative">
              <FaShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </li>

          {!isLoggedIn ? (
            <li><Link to="/login">Bejelentkezés</Link></li>
          ) : (
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                Kijelentkezés
              </button>
            </li>
          )}
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-700 px-4 py-3 space-y-3 flex flex-col">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 hover:underline">
            Főoldal
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block py-2 hover:underline">
            Rólunk
          </Link>
          <Link to="/products" onClick={() => setMenuOpen(false)} className="block py-2 hover:underline">
            Termékek
          </Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block py-2 hover:underline">
            Kapcsolat
          </Link>
          {isAdmin && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-2 hover:underline">
              Admin
            </Link>
          )}

          <Link
            to="/cart"
            className="relative inline-block py-2"
            onClick={() => setMenuOpen(false)}
          >
            <FaShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-3 bg-yellow-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {!isLoggedIn ? (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-2 hover:underline"
            >
              Bejelentkezés
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-3 py-2 rounded hover:bg-red-700 block w-full text-left"
            >
              Kijelentkezés
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
