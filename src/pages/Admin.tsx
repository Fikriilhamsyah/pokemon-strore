import React, { useState } from "react";

import ImportCSV from "../components/ImportCSV";

const Admin = () => {
  const [products, setProducts] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const [editId, setEditId] = useState<number | null>(null);

  // CREATE + UPDATE
  const saveProduct = () => {
    if (!form.name || !form.price || !form.description || !form.category || !form.image) {
      alert("Please complete all fields");
      return;
    }

    // UPDATE
    if (editId !== null) {
      const updatedProducts = products.map((item: any) =>
        item.id === editId
          ? {
              ...item,
              ...form,
            }
          : item,
      );

      setProducts(updatedProducts);

      setEditId(null);

      alert("Product updated!");
    }

    // CREATE
    else {
      const newProduct = {
        id: Date.now(),
        ...form,
      };

      setProducts([...products, newProduct]);

      alert("Product added!");
    }

    // RESET
    setForm({
      name: "",
      price: "",
      description: "",
      category: "",
      image: "",
    });
  };

  // DELETE
  const deleteProduct = (id: number) => {
    const filtered = products.filter((item: any) => item.id !== id);

    setProducts(filtered);
  };

  // EDIT
  const editProduct = (product: any) => {
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category || "",
      image: product.image || "",
    });

    setEditId(product.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-6 py-6 md:py-10">
      {/* HEADER */}
      <div className="mb-10">
        <p
          className="
            uppercase
            tracking-[6px]
            text-cyan-400
            text-sm
          "
        >
          Admin Dashboard
        </p>

        <h1
          className="
            text-white
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-black
            mt-4
          "
        >
          Manage Products
        </h1>

        <p
          className="
            text-white/50
            mt-4
            text-lg
            max-w-2xl
          "
        >
          Create, update and manage pokemon products with futuristic dashboard
          experience.
        </p>
      </div>

      {/* GRID */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-[420px_1fr]
          gap-8
          items-start
        "
      >
        {/* LEFT */}
        <div className="space-y-8">
          {/* FORM CARD */}
          <div
            className="
              relative
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              overflow-hidden
            "
          >
            {/* GLOW */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-br
                from-cyan-500/10
                via-blue-500/5
                to-transparent
                blur-3xl
              "
            />

            <div className="relative z-10 p-7">
              <h2
                className="
                  text-white
                  text-2xl
                  font-bold
                  mb-6
                "
              >
                {editId !== null ? "Update Product" : "Create Product"}
              </h2>

              <div className="space-y-5">
                {/* NAME */}
                <div>
                  <label
                    className="
                      text-white/60
                      text-sm
                      mb-2
                      block
                    "
                  >
                    Product Name
                  </label>

                  <input
                    type="text"
                    placeholder="Pokemon name"
                    value={form.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-black/40
                      border
                      border-white/10
                      text-white
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      focus:border-cyan-500
                      transition
                    "
                  />
                </div>

                {/* PRICE */}
                <div>
                  <label
                    className="
                      text-white/60
                      text-sm
                      mb-2
                      block
                    "
                  >
                    Price
                  </label>

                  <input
                    type="number"
                    placeholder="Product price"
                    value={form.price}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setForm({
                        ...form,
                        price: e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-black/40
                      border
                      border-white/10
                      text-white
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      focus:border-cyan-500
                      transition
                    "
                  />
                </div>

                {/* CATEGORY */}
                <div>
                  <label
                    className="
                      text-white/60
                      text-sm
                      mb-2
                      block
                    "
                  >
                    Category
                  </label>

                  <input
                    type="text"
                    placeholder="Pokemon category"
                    value={form.category}
                    onChange={(
                      e: React.ChangeEvent<HTMLInputElement>
                    ) =>
                      setForm({
                        ...form,
                        category: e.target.value,
                      })
                    }
                    className="
                      w-full
                      bg-black/40
                      border
                      border-white/10
                      text-white
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      focus:border-cyan-500
                      transition
                    "
                  />
                </div>

                {/* IMAGE */}
                <div>
                  <label
                    className="
                      text-white/60
                      text-sm
                      mb-2
                      block
                    "
                  >
                    Product Image
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(
                      e: React.ChangeEvent<HTMLInputElement>
                    ) => {
                      const file =
                        e.target.files?.[0];

                      if (!file) return;

                      const imageUrl =
                        URL.createObjectURL(file);

                      setForm({
                        ...form,
                        image: imageUrl,
                      });
                    }}
                    className="
                      w-full
                      bg-black/40
                      border
                      border-white/10
                      text-white
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      file:mr-4
                      file:px-4
                      file:py-2
                      file:border-0
                      file:rounded-xl
                      file:bg-cyan-500
                      file:text-white
                      file:font-bold
                    "
                  />
                </div>

                {form.image && (
                  <div
                    className="
                      mt-4
                      rounded-2xl
                      overflow-hidden
                      border
                      border-white/10
                      bg-black/40
                      p-4
                      flex
                      justify-center
                    "
                  >
                    <img
                      src={form.image}
                      alt="Preview"
                      className="
                        h-48
                        object-contain
                      "
                    />
                  </div>
                )}

                {/* DESCRIPTION */}
                <div>
                  <label
                    className="
                      text-white/60
                      text-sm
                      mb-2
                      block
                    "
                  >
                    Description
                  </label>

                  <textarea
                    placeholder="Product description"
                    value={form.description}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      setForm({
                        ...form,
                        description: e.target.value,
                      })
                    }
                    rows={5}
                    className="
                      w-full
                      bg-black/40
                      border
                      border-white/10
                      text-white
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      resize-none
                      focus:border-cyan-500
                      transition
                    "
                  />
                </div>

                {/* BUTTON */}
                <button
                  onClick={saveProduct}
                  className="
                    w-full
                    py-4
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500
                    to-blue-500
                    text-white
                    font-bold
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    shadow-[0_0_30px_rgba(34,211,238,0.25)]
                  "
                >
                  {editId !== null ? "Update Product" : "Add Product"}
                </button>
              </div>
            </div>
          </div>

          {/* IMPORT */}
          <div
            className="
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              p-6
            "
          >
            <ImportCSV setProducts={setProducts} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          {products.length === 0 && (
            <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10
                text-center
              "
            >
              <p className="text-white/60">No products available</p>
            </div>
          )}

          {products.map((item: any) => (
            <div
              key={item.id}
              className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-6
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-6
              "
            >
              {/* GLOW */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-cyan-500/5
                  via-transparent
                  to-emerald-500/5
                "
              />

              {/* CONTENT */}
              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-6">
                <div
                  className="
                    w-full
                    h-full
                    lg:w-32
                    lg:h-32
                    rounded-3xl
                    bg-black/40
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                  "
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="
                      w-full
                      h-full
                      object-contain
                      p-3
                    "
                  />
                </div>

                <div>
                  <h2
                    className="
                      text-white
                      text-2xl
                      font-bold
                    "
                  >
                    {item.name}
                  </h2>

                  <p
                    className="
                      inline-block
                      mt-3
                      px-4
                      py-2
                      rounded-full
                      bg-cyan-500/10
                      border
                      border-cyan-500/20
                      text-cyan-400
                      text-sm
                      uppercase
                      tracking-[3px]
                    "
                  >
                    {item.category}
                  </p>

                  <p
                    className="
                      text-cyan-400
                      text-xl
                      font-bold
                      mt-2
                    "
                  >
                    Rp {item.price}
                  </p>

                  <p
                    className="
                      text-white/50
                      mt-4
                      leading-7
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </div>

              {/* ACTION */}
              <div
                className="
                  relative
                  z-10
                  flex
                  gap-3
                "
              >
                <button
                  onClick={() => editProduct(item)}
                  className="
                    px-6
                    py-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500
                    to-blue-500
                    text-white
                    font-bold
                    hover:scale-105
                    transition
                  "
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(item.id)}
                  className="
                    px-6
                    py-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-red-500
                    to-orange-500
                    text-white
                    font-bold
                    hover:scale-105
                    transition
                  "
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
