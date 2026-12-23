import { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import Hero from "../components/Hero/Hero";
import ExploreMenu from "../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../components/FoodDisplay/FoodDisplay";

const Home = () => {
  const { user } = useContext(StoreContext);
  const [category, setCategory] = useState("All");

  return (
    <div>
      <section className="mb-10 grid gap-8 rounded-[2rem] bg-brand px-6 py-10 text-white sm:px-12 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <p className="font-medium text-white/80">Hi {user?.name?.split(" ")[0]}, hungry?</p>
          <h1 className="mt-2 text-4xl font-extrabold leading-none sm:text-6xl">Every craving meets here.</h1>
          <p className="mt-4 max-w-md text-white/85">Free delivery on orders above ₹499. Pay online or on delivery.</p>
          <a href="#food-display" className="mt-6 inline-block rounded-full bg-accent px-7 py-3 font-bold text-ink">See the menu</a>
        </div>
        {/* signboard: each sign picks a category */}
        <div className="flex flex-col items-start gap-3">
          {[["Burger", "-rotate-2"], ["Pizza", "rotate-2 self-end"], ["Desserts", "-rotate-1"]].map(([name, tilt]) => (
            <a key={name} href="#food-display" onClick={() => setCategory(name)}
              className={`${tilt} rounded-lg border-4 border-ink bg-accent px-6 py-2 font-display text-2xl font-extrabold text-ink`}>
              {name}
            </a>
          ))}
        </div>
      </section>

      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
    </div>
  );
};

export default Home;
