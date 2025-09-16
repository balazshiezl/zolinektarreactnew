import Container from "./Container";
import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Hero() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { isLoggedIn, login } = useContext(AuthContext);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.token) {
        login(data.token, data.isAdmin);
        setMessage("Sikeres bejelentkezés!");
        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage(data.error || "Hiba a bejelentkezés során.");
      }
    } catch {
      setMessage("Szerver hiba, próbáld újra.");
    }
  };

  return (
    <div className="bg-[url('/src/assets/honey-bg.jpg')] bg-cover bg-center h-[70vh] flex items-center">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black bg-opacity-50 p-6 rounded-lg text-white h-full">
          
          {/* Bal oldal → Bejelentkezés CSAK ha nincs belépve */}
          {!isLoggedIn && (
            <div className="flex flex-col justify-center items-center text-center">
              <h2 className="text-2xl font-bold mb-4">Bejelentkezés</h2>
              <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full p-2 rounded text-black"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Jelszó"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full p-2 rounded text-black"
                />
                <div className="flex justify-center gap-3">
                  <button
                    type="submit"
                    className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-600"
                  >
                    Bejelentkezés
                  </button>
                  <Link
                    to="/register"
                    className="bg-gray-300 text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-400"
                  >
                    Regisztráció
                  </Link>
                </div>
              </form>
              {message && <p className="mt-4">{message}</p>}
            </div>
          )}

          {/* Jobb oldal → Üdvözlő rész mindig látszik */}
          <div className="flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl font-bold mb-4">Üdvözöl a ZoliNektár</h1>
            <p className="mb-6">Természetes mézek, közvetlenül a termelőtől.</p>
            <a
              href="/products"
              className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-600"
            >
              Termékeink
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
