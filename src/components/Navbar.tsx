import React, { useContext, useState } from "react";

import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext<any>(CartContext);

  const [open, setOpen] = useState(false);

  return (
    <header
      className="
        sticky
        top-0
        z-50
        backdrop-blur-2xl
        bg-black/40
        border-b
        border-white/10
      "
    >
      {/* GLOW */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-cyan-500/5
          via-transparent
          to-emerald-500/5
          pointer-events-none
        "
      />

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-5
          md:px-6
          py-4
          flex
          items-center
          justify-between
        "
      >
        {/* LOGO */}
        <Link to="/">
          <div className="flex items-center gap-3">
            <div
              className="
                w-10
                h-10
                rounded-2xl
                bg-gradient-to-br
                from-cyan-500
                to-blue-500
                flex
                items-center
                justify-center
                text-white
                font-black
                shadow-[0_0_25px_rgba(34,211,238,0.35)]
              "
            >
              P
            </div>

            <div>
              <h1
                className="
                  text-white
                  text-xl
                  md:text-2xl
                  font-black
                  tracking-wide
                "
              >
                PokemonStore
              </h1>

              <p
                className="
                  text-white/40
                  text-xs
                  tracking-[3px]
                  uppercase
                "
              >
                Marketplace
              </p>
            </div>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div
          className="
            hidden
            md:flex
            items-center
            gap-3
          "
        >
          <Link
            to="/"
            className="
              px-5
              py-3
              rounded-2xl
              text-white/70
              hover:text-white
              hover:bg-white/5
              transition
            "
          >
            Home
          </Link>

          <Link
            to="/admin"
            className="
              px-5
              py-3
              rounded-2xl
              text-white/70
              hover:text-white
              hover:bg-white/5
              transition
            "
          >
            Admin
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="
              relative
              ml-2
              w-14
              h-14
              rounded-2xl
              border
              border-white/10
              bg-white/[0.05]
              backdrop-blur-xl
              flex
              items-center
              justify-center
              text-2xl
              hover:scale-105
              transition
            "
          >
            🛒
            {cart.length > 0 && (
              <span
                className="
                  absolute
                  -top-1
                  -right-1
                  min-w-[24px]
                  h-6
                  px-2
                  rounded-full
                  bg-gradient-to-r
                  from-red-500
                  to-orange-500
                  text-white
                  text-xs
                  font-bold
                  flex
                  items-center
                  justify-center
                  shadow-lg
                "
              >
                {cart.length}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="
            md:hidden
            w-12
            h-12
            rounded-2xl
            border
            border-white/10
            bg-white/[0.05]
            backdrop-blur-xl
            flex
            items-center
            justify-center
            text-white
            text-2xl
          "
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-300
          ${open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div
          className="
            px-5
            pb-5
            flex
            flex-col
            gap-3
          "
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="
              px-5
              py-4
              rounded-2xl
              bg-white/[0.04]
              border
              border-white/10
              text-white/80
              backdrop-blur-xl
            "
          >
            Home
          </Link>

          <Link
            to="/admin"
            onClick={() => setOpen(false)}
            className="
              px-5
              py-4
              rounded-2xl
              bg-white/[0.04]
              border
              border-white/10
              text-white/80
              backdrop-blur-xl
            "
          >
            Admin
          </Link>

          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="
              px-5
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              text-white
              font-bold
              flex
              items-center
              justify-between
            "
          >
            Cart
            <span
              className="
                bg-white/20
                px-3
                py-1
                rounded-full
                text-sm
              "
            >
              {cart.length}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
