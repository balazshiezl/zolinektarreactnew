import { useCart } from "../context/CartContext";
import Container from "../components/Container";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) =>
      sum +
      item.quantity *
        (item.discount
          ? Math.round(item.price * (1 - item.discount / 100))
          : item.price),
    0
  );

  return (
    <Container>
      <h1 className="text-3xl font-bold my-6">Kosár</h1>

      {cart.length === 0 ? (
        <p>A kosár üres.</p>
      ) : (
        <div>
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">Név</th>
                <th className="border px-2 py-1">Darab</th>
                <th className="border px-2 py-1">Ár</th>
                <th className="border px-2 py-1">Művelet</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td className="border px-2 py-1">{item.name}</td>
                  <td className="border px-2 py-1">{item.quantity}</td>
                  <td className="border px-2 py-1">
                    {item.discount
                      ? Math.round(item.price * (1 - item.discount / 100))
                      : item.price}{" "}
                    Ft
                  </td>
                  <td className="border px-2 py-1">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Törlés
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xl font-bold mt-4">Összesen: {total} Ft</p>

          <button
            onClick={clearCart}
            className="bg-gray-600 text-white px-4 py-2 rounded mt-4"
          >
            Kosár ürítése
          </button>
        </div>
      )}
    </Container>
  );
}
