import { useState, useEffect } from "react";
import Container from "../components/Container";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    type: "",
    quantity: "",
    description: "",
    image: null,
    price: "",
    discount: "",
  });

  // 🔐 Token + admin jogosultság ellenőrzés
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:4000/admin/data", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 403 || res.status === 401) {
          navigate("/"); // nincs jogosultság
        }
        return res.json();
      })
      .then(() => {
        setLoading(false);
      })
      .catch(() => {
        navigate("/");
      });
  }, [navigate]);

  // 📂 Termékek betöltése localStorage-ból
  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = form.image;
    if (form.image instanceof File) {
      const data = new FormData();
      data.append("image", form.image);

      const res = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      imageUrl = result.imageUrl;
    }

    const productData = {
      id: editId || Date.now(),
      name: form.name,
      type: form.type,
      quantity: Number(form.quantity),
      description: form.description,
      price: Number(form.price),
      discount: form.discount ? Number(form.discount) : null,
      image: imageUrl,
      date: new Date().toISOString().split("T")[0],
    };

    let updated;
    if (editId) {
      updated = products.map((p) => (p.id === editId ? productData : p));
      setEditId(null);
    } else {
      updated = [...products, productData];
    }

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setForm({
      name: "",
      type: "",
      quantity: "",
      description: "",
      image: null,
      price: "",
      discount: "",
    });
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setForm({
      name: product.name,
      type: product.type,
      quantity: product.quantity,
      description: product.description,
      image: product.image,
      price: product.price,
      discount: product.discount ?? "",
    });
  };

  if (loading) {
    return (
      <Container>
        <p className="text-center mt-10">Ellenőrzés folyamatban...</p>
      </Container>
    );
  }

  return (
    <Container>
      <h1 className="text-3xl font-bold mt-10 mb-6 text-center">
        Admin – Termékfeltöltés
      </h1>

      {/* űrlap */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 mb-10 space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Termék neve"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="type"
          placeholder="Típus"
          value={form.type}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Darabszám"
          value={form.quantity}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Ár (Ft)"
          value={form.price}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="number"
          name="discount"
          placeholder="Kedvezmény (%) - opcionális"
          value={form.discount}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full border rounded-lg p-2"
          required={!editId && !form.image}
        />
        <textarea
          name="description"
          placeholder="Leírás"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
        >
          {editId ? "Módosítás mentése" : "Mentés"}
        </button>
      </form>

      {/* táblázat */}
      <h2 className="text-2xl font-semibold mb-4">Mentett termékek</h2>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-2 py-1">Név</th>
              <th className="border px-2 py-1">Ár</th>
              <th className="border px-2 py-1">Kedvezmény</th>
              <th className="border px-2 py-1">Típus</th>
              <th className="border px-2 py-1">Darab</th>
              <th className="border px-2 py-1">Kép</th>
              <th className="border px-2 py-1">Leírás</th>
              <th className="border px-2 py-1">Dátum</th>
              <th className="border px-2 py-1">Művelet</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="border px-2 py-1">{p.name}</td>
                <td className="border px-2 py-1">{p.price} Ft</td>
                <td className="border px-2 py-1">
                  {p.discount ? `${p.discount}%` : "-"}
                </td>
                <td className="border px-2 py-1">{p.type}</td>
                <td className="border px-2 py-1">{p.quantity}</td>
                <td className="border px-2 py-1">
                  <img src={p.image} alt={p.name} className="h-12" />
                </td>
                <td className="border px-2 py-1">{p.description}</td>
                <td className="border px-2 py-1">{p.date}</td>
                <td className="border px-2 py-1">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 px-2 py-1 rounded"
                  >
                    Módosít
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
}
