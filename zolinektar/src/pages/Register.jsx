import { useState } from "react";
import Container from "../components/Container";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:4000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage(data.message);
      setTimeout(() => navigate("/"), 1500); // 1.5 mp után visszadob a főoldalra (ahol login van)
    } else {
      setMessage(data.error);
    }
  };

  return (
    <Container>
      <h1 className="text-3xl font-bold mt-10 mb-6 text-center">Regisztráció</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 space-y-4 max-w-md mx-auto"
      >
        <input
          type="text"
          name="username"
          placeholder="Felhasználónév"
          value={form.username}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Jelszó"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
        >
          Regisztráció
        </button>
      </form>
      {message && <p className="text-center mt-4">{message}</p>}
    </Container>
  );
}
