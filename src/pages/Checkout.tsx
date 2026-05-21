import React, { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart } = useContext<any>(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (acc: number, item: any) => acc + item.price * item.qty,
    0,
  );

  const handleCheckout = () => {
    navigate("/success");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div
        className="
          rounded-[32px]
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          p-8
        "
      >
        <p
          className="
            uppercase
            tracking-[6px]
            text-cyan-400
            text-sm
          "
        >
          Checkout
        </p>

        <h1
          className="
            text-white
            text-5xl
            font-black
            mt-4
          "
        >
          Complete Your Order
        </h1>

        <div className="space-y-4 mt-10">
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="
                flex
                justify-between
                border-b
                border-white/10
                pb-4
              "
            >
              <div>
                <h2 className="text-white">{item.name}</h2>

                <p className="text-white/50">Qty : {item.qty}</p>
              </div>

              <p className="text-cyan-400 font-bold">
                Rp {item.price * item.qty}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <div
            className="
              flex
              justify-between
              items-center
            "
          >
            <h2
              className="
                text-white
                text-3xl
                font-black
              "
            >
              Total
            </h2>

            <h2
              className="
                text-cyan-400
                text-3xl
                font-black
              "
            >
              Rp {total}
            </h2>
          </div>

          <button
            onClick={handleCheckout}
            className="
              w-full
              mt-8
              py-5
              rounded-3xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              text-white
              text-xl
              font-bold
              hover:scale-[1.02]
              transition
            "
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
