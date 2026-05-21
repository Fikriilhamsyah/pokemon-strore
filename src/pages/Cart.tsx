import React, { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  
  const { cart, removeFromCart, increaseQty, decreaseQty, checkout } =
    useContext<any>(CartContext);

  const total = cart.reduce(
    (acc: number, item: any) => acc + item.price * item.qty,
    0,
  );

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
          Shopping Cart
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
          Your Collection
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
          Manage your pokemon collection with futuristic marketplace experience.
        </p>
      </div>

      {/* EMPTY */}
      {cart.length === 0 && (
        <div
          className="
            relative
            overflow-hidden
            rounded-[28px]
            md:rounded-[32px]
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-10
            text-center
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

          <div className="relative z-10">
            <p className="text-white/60 text-lg">Your cart is empty</p>
          </div>
        </div>
      )}

      {/* CART ITEMS */}
      <div className="space-y-6">
        {cart.map((item: any) => (
          <div
            key={item.id}
            className="
              relative
              overflow-hidden
              rounded-[28px]
              md:rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              p-5
              md:p-6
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
            <div
              className="
                relative
                z-10
                flex
                flex-col
                xl:flex-row
                xl:items-center
                xl:justify-between
                gap-6
              "
            >
              {/* LEFT */}
              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  items-start
                  sm:items-center
                  gap-5
                  w-full
                "
              >
                {/* IMAGE */}
                <div
                  className="
                    w-full
                    h-[180px]
                    sm:w-32
                    sm:h-32
                    rounded-3xl
                    bg-black/40
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                    flex-shrink-0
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
                      drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]
                    "
                  />
                </div>

                {/* INFO */}
                <div className="w-full">
                  <p
                    className="
                      inline-block
                      px-4
                      py-2
                      rounded-full
                      bg-cyan-500/10
                      border
                      border-cyan-500/20
                      text-cyan-400
                      text-xs
                      uppercase
                      tracking-[3px]
                    "
                  >
                    {item.type}
                  </p>

                  <h2
                    className="
                      text-white
                      text-2xl
                      md:text-3xl
                      font-black
                      capitalize
                      mt-4
                    "
                  >
                    {item.name}
                  </h2>

                  <p
                    className="
                      text-white/50
                      mt-2
                    "
                  >
                    Rp {item.price}
                  </p>

                  {/* ACTION */}
                  <div
                    className="
                      flex
                      flex-wrap
                      gap-3
                      mt-5
                    "
                  >
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-gradient-to-r
                        from-emerald-500
                        to-green-500
                        text-white
                        text-xl
                        font-bold
                        hover:scale-105
                        transition
                      "
                    >
                      +
                    </button>

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-gradient-to-r
                        from-yellow-500
                        to-orange-500
                        text-white
                        text-xl
                        font-bold
                        hover:scale-105
                        transition
                      "
                    >
                      -
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="
                        px-5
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
              </div>

              {/* RIGHT */}
              <div
                className="
                  relative
                  z-10
                  w-full
                  xl:w-auto
                "
              >
                <div
                  className="
                    rounded-3xl
                    bg-black/40
                    border
                    border-white/10
                    px-6
                    py-5
                    text-center
                  "
                >
                  <p className="text-white/40 text-sm">Total Price</p>

                  <h2
                    className="
                      text-cyan-400
                      text-3xl
                      font-black
                      mt-2
                    "
                  >
                    Rp {item.price * item.qty}
                  </h2>

                  <p
                    className="
                      text-white/50
                      mt-2
                    "
                  >
                    Qty : {item.qty}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CHECKOUT */}
      {cart.length > 0 && (
        <div
          className="
            relative
            overflow-hidden
            rounded-[28px]
            md:rounded-[32px]
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-6
            md:p-8
            mt-8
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

          <div className="relative z-10">
            <div
              className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-5
              "
            >
              <div>
                <p className="text-white/50">Grand Total</p>

                <h2
                  className="
                    text-white
                    text-4xl
                    font-black
                    mt-2
                  "
                >
                  Rp {total}
                </h2>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="
                  px-10
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-500
                  text-white
                  text-lg
                  font-bold
                  hover:scale-105
                  transition-all
                  duration-300
                  shadow-[0_0_35px_rgba(34,211,238,0.3)]
                "
              >
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
