import { useState } from "react";
import toast from "react-hot-toast";
import { createProductApi } from "../api/api";

function Pregister() {
  const [productname, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDes] = useState("");
  const [loading, setLoading] = useState(false);

  const Submit = async (e) => {
    e.preventDefault();
    if (!productname || !price) return toast.error("Please fill in all fields");

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("productname", productname);
      formData.append("price", price);
      formData.append("description", description);
      const response = await createProductApi(formData);

      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setPrice("");
        setDes("");
      } else toast.error(response.data.message);
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <form onSubmit={Submit} className="p-8 rounded-md shadow-md w-full max-w-md" style={{ backgroundColor: 'var(--card-bg)' }}>
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>

        <input
          value={productname}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name of Product"
          className="w-full p-3 mb-4 border border-gray-300 rounded-md"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          className="w-full p-3 mb-4 border border-gray-300 rounded-md"
        />
        <textarea
          value={description}
          onChange={(e) => setDes(e.target.value)}
          placeholder="Description"
          rows={4}
          className="w-full p-3 mb-4 border border-gray-300 rounded-md"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 rounded-md"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
}

export default Pregister;
