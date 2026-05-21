import React from "react";

import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-4
      "
    >
      <div
        className="
          max-w-2xl
          w-full
          rounded-[40px]
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          p-10
          text-center
        "
      >
        <div
          className="
            w-32
            h-32
            rounded-full
            bg-gradient-to-r
            from-cyan-500
            to-blue-500
            mx-auto
            flex
            items-center
            justify-center
            text-6xl
            shadow-[0_0_50px_rgba(34,211,238,0.3)]
          "
        >
          ✓
        </div>

        <h1
          className="
            text-white
            text-5xl
            font-black
            mt-10
          "
        >
          Payment Success
        </h1>

        <p
          className="
            text-white/50
            text-lg
            leading-8
            mt-6
          "
        >
          Your pokemon order has been successfully processed.
        </p>

        <Link to="/">
          <button
            className="
              mt-10
              px-10
              py-5
              rounded-3xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              text-white
              text-lg
              font-bold
              hover:scale-105
              transition
            "
          >
            Back To Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Success;
