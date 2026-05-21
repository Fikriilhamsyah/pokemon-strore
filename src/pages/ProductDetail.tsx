import React, { useContext, useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

import { CartContext } from "../context/CartContext";

import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();

  const [product, setProduct] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext<any>(CartContext);

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );

      const detail = response.data;

      setProduct({
        id: detail.id,

        name: detail.name,

        image: detail.sprites.other["official-artwork"].front_default,

        type: detail.types[0].type.name,

        price: Math.floor(Math.random() * 100000) + 50000,

        description: `${detail.name} is a pokemon with ${detail.types[0].type.name} type.`,
      });
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  // LOADING
  if (loading) {
    return (
      <div className="py-32 text-center">
        <p
          className="
            text-white/60
            text-xl
          "
        >
          Loading pokemon...
        </p>
      </div>
    );
  }

  // EMPTY
  if (!product) {
    return (
      <div className="py-32 text-center">
        <p
          className="
            text-white/60
            text-xl
          "
        >
          Product not found
        </p>
      </div>
    );
  }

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
          Pokemon Detail
        </p>

        <h1
          className="
            text-white
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-black
            capitalize
            mt-4
          "
        >
          {product.name}
        </h1>

        <p
          className="
            text-white/50
            mt-4
            text-base
            md:text-lg
            leading-8
            max-w-2xl
          "
        >
          Explore futuristic pokemon marketplace experience with premium
          collection showcase.
        </p>
      </div>

      {/* CARD */}
      <div
        className="
          relative
          overflow-hidden
          rounded-[28px]
          md:rounded-[40px]
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
        "
      >
        {/* GLOW */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-cyan-500/10
            via-transparent
            to-blue-500/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            z-10
            grid
            lg:grid-cols-2
            gap-10
            items-center
            p-6
            md:p-10
          "
        >
          {/* IMAGE */}
          <div
            className="
              relative
              flex
              items-center
              justify-center
              min-h-[350px]
              md:min-h-[500px]
            "
          >
            {/* IMAGE GLOW */}
            <div
              className="
                absolute
                w-[280px]
                h-[280px]
                md:w-[420px]
                md:h-[420px]
                rounded-full
                bg-cyan-500/20
                blur-3xl
              "
            />

            <img
              src={product.image}
              alt={product.name}
              className="
                relative
                z-10
                w-full
                max-w-[280px]
                md:max-w-[500px]
                object-contain
                drop-shadow-[0_0_50px_rgba(255,255,255,0.2)]
                hover:scale-105
                transition-all
                duration-500
              "
            />
          </div>

          {/* CONTENT */}
          <div className="relative z-10">
            {/* TYPE */}
            <div
              className="
                inline-flex
                px-5
                py-3
                rounded-full
                bg-cyan-500/10
                border
                border-cyan-500/20
                backdrop-blur-xl
              "
            >
              <p
                className="
                  text-cyan-400
                  text-xs
                  uppercase
                  tracking-[4px]
                  font-bold
                "
              >
                {product.type}
              </p>
            </div>

            {/* TITLE */}
            <h1
              className="
                text-white
                text-4xl
                md:text-6xl
                font-black
                capitalize
                mt-6
                leading-tight
              "
            >
              {product.name}
            </h1>

            {/* PRICE */}
            <div className="mt-8">
              <p
                className="
                  text-white/40
                  text-sm
                "
              >
                Price
              </p>

              <h2
                className="
                  text-cyan-400
                  text-4xl
                  md:text-5xl
                  font-black
                  mt-2
                "
              >
                Rp {product.price}
              </h2>
            </div>

            {/* DESCRIPTION */}
            <div
              className="
                mt-8
                rounded-3xl
                border
                border-white/10
                bg-black/30
                p-6
              "
            >
              <p
                className="
                  text-white/60
                  leading-8
                  text-base
                  md:text-lg
                "
              >
                {product.description}
              </p>
            </div>

            {/* STATS */}
            <div
              className="
                grid
                grid-cols-2
                gap-4
                mt-8
              "
            >
              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-black/30
                  p-5
                "
              >
                <p className="text-white/40">Category</p>

                <h2
                  className="
                    text-white
                    text-xl
                    font-bold
                    capitalize
                    mt-2
                  "
                >
                  {product.type}
                </h2>
              </div>

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-black/30
                  p-5
                "
              >
                <p className="text-white/40">Pokemon ID</p>

                <h2
                  className="
                    text-white
                    text-xl
                    font-bold
                    mt-2
                  "
                >
                  #{product.id}
                </h2>
              </div>
            </div>

            {/* BUTTON */}
            <button
              onClick={() => {
                addToCart(product);

                toast.success(
                    `${product.name} added to cart`,
                    {
                        icon: "🛒",
                    }
                );
              }}

              className="
                w-full
                mt-10
                py-5
                rounded-3xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-500
                text-white
                text-lg
                md:text-xl
                font-bold
                hover:scale-[1.02]
                transition-all
                duration-300
                shadow-[0_0_40px_rgba(34,211,238,0.3)]
              "
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
