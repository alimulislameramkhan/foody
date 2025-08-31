import React from "react";
import { FaCoffee, FaHamburger, FaCocktail, FaIceCream } from "react-icons/fa"; 

const menuItems = [
  {
    icon: <FaCoffee size={36} className="text-black-600" />,
    title: "Breakfast",
    desc: "Start your day with freshly brewed coffee and delicious breakfast items made to energize you.",
  },
  {
    icon: <FaHamburger size={36} className="text-red-600" />,
    title: "Main Dishes",
    desc: "Savor our hearty main dishes, crafted with fresh ingredients and bursting with flavor.",
  },
  {
    icon: <FaCocktail size={36} className="text-black-600" />,
    title: "Drinks",
    desc: "Refreshing beverages and creative cocktails to complement every meal and occasion.",
  },
  {
    icon: <FaIceCream size={36} className="text-red-600" />,
    title: "Desserts",
    desc: "Indulge in our sweet dessert collection, the perfect way to end your meal.",
  },
];

export default function BrowseMenu() {
  return (
    <section className="py-16 px-6 bg-white">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
        Browse Our Menu
      </h2>

      {/* Menu Items Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition"
          >
            <div className="mb-4 bg-gray-100 p-4 rounded-full">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
            <button className="text-red-600 font-medium hover:underline">
              Explore Menu
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
