import React, { useContext } from "react";

import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import toast from "react-hot-toast";

const gradients = [
  {
    glow:
      "from-cyan-500/40 via-blue-500/20 to-transparent",

    border: "border-cyan-500/20",

    button:
      "from-cyan-500 to-blue-500",

    text: "text-cyan-300",

    shadow:
      "shadow-[0_0_40px_rgba(34,211,238,0.15)]",
  },

  {
    glow:
      "from-emerald-500/40 via-green-500/20 to-transparent",

    border: "border-emerald-500/20",

    button:
      "from-emerald-500 to-green-500",

    text: "text-emerald-300",

    shadow:
      "shadow-[0_0_40px_rgba(16,185,129,0.15)]",
  },

  {
    glow:
      "from-yellow-500/40 via-orange-500/20 to-transparent",

    border: "border-yellow-500/20",

    button:
      "from-yellow-500 to-orange-500",

    text: "text-yellow-300",

    shadow:
      "shadow-[0_0_40px_rgba(234,179,8,0.15)]",
  },
];

const ProductCard = ({
  product,
}: {
  product: any;
}) => {
  const { addToCart } =
    useContext<any>(CartContext);

  const theme =
    gradients[
      product.id % gradients.length
    ];

  return (
    <div
      className="
        group
        relative
        mt-20
        hover:-translate-y-2
        transition-all
        duration-500
      "
    >
      {/* GLOW */}
      <div
        className={`
          absolute
          inset-0
          rounded-[36px]
          bg-gradient-to-br
          ${theme.glow}
          blur-3xl
          opacity-60
          group-hover:opacity-100
          transition
          duration-500
        `}
      />

      {/* CARD */}
      <div
        className={`
          relative
          z-10
          rounded-[36px]
          border
          ${theme.border}
          bg-white/[0.05]
          backdrop-blur-xl
          overflow-visible
          ${theme.shadow}
        `}
      >

        {/* CONTENT */}
        <div className="relative z-10 p-6">
          {/* IMAGE */}
          <Link to={`/product/${product.id}`}>
            <div className="flex justify-center -mt-24">
              <img
                src={product.image}
                alt={product.name}
                className="
                  h-56
                  object-contain
                  drop-shadow-[0_25px_45px_rgba(255,255,255,0.18)]
                  group-hover:scale-110
                  group-hover:-translate-y-2
                  transition-all
                  duration-500
                "
              />
            </div>
          </Link>

          {/* TYPE */}
          <div
            className="
              inline-flex
              px-4
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              backdrop-blur-md
              mt-4
            "
          >
            <p
              className={`
                text-xs
                font-bold
                uppercase
                tracking-[4px]
                ${theme.text}
              `}
            >
              {product.type}
            </p>
          </div>

          {/* TITLE */}
          <h2
            className="
              text-white
              text-2xl
              font-black
              capitalize
              mt-5
              leading-tight
            "
          >
            {product.name}
          </h2>

          {/* PRICE */}
          <div className="mt-5">
            <p className="text-white/50 text-sm">
              Price
            </p>

            <p
              className="
                text-white
                text-3xl
                font-black
                mt-1
              "
            >
              Rp {product.price}
            </p>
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
            className={`
              relative
              overflow-hidden
              w-full
              mt-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              ${theme.button}
              text-white
              font-bold
              transition-all
              duration-300
              hover:scale-[1.03]
              active:scale-[0.98]
              shadow-2xl
            `}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;