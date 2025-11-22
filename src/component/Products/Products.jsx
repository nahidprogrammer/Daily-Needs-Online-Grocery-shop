import { useState } from "react";
import Heding from "../Heding/Heding";
import productslist from "../Productslist/Productslist";
import Cards from "../Cards/Cards";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetable", "Dairy", "SeaFood"];
  const [active, setActive] = useState("All");

  // Filtering logic
  const filteredProducts =
    active === "All"
      ? productslist
      : productslist.filter((p) => p.category === active);

  return (
    <section>
      <div className="min-h-screen max-w-[1400px] mx-auto px-10 py-20">
        <Heding highlight="Our " heding="Products" />

        {/* Category Buttons */}
        <div className="flex justify-center gap-10 mt-10">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${
                active === category
                  ? "bg-orange-500 text-white"
                  : "bg-zinc-100 text-black"
              }`}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-4 gap-10 mt-14">
          {filteredProducts.map((product) => (
            <Cards
               image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
