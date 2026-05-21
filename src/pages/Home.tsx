import React, { useEffect, useState } from "react";

import { getPokemons } from "../api/pokemonApi";

import ProductCard from "../components/ProductCard";
import HeroSlider from "../components/HeroSlider";

const Home = () => {
  const [products, setProducts] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    setLoading(true);

    const data = await getPokemons();

    setProducts(data);

    setLoading(false);
  };

  const filteredProducts = products.filter((item: any) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* HERO FULL WIDTH */}
      <HeroSlider />

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-10">
        {/* SEARCH */}
        <div className="mb-12">
          <input
            type="text"
            placeholder="Search pokemon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              bg-[#111]
              border
              border-white/10
              text-white
              p-4
              rounded-2xl
              outline-none
              focus:ring-2
              focus:ring-cyan-500
              placeholder:text-white/40
            "
          />
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-20">
            <p className="text-xl text-white/70">Loading pokemon...</p>
          </div>
        )}

        {/* EMPTY */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-white/70">No pokemon found</p>
          </div>
        )}

        {/* PRODUCT GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-x-6
            gap-y-6
          "
        >
          {filteredProducts.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
