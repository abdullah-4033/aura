'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4">
          Welcome to StepUp Shoes 👟
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Premium branded footwear for comfort, style, and performance.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          StepUp Shoes offers a wide variety of high-quality shoes for men, women, and kids. Whether you're looking for stylish sneakers, formal dress shoes, or durable sports footwear — we’ve got you covered with top brands and unbeatable comfort.
        </p>
      </section>

      {/* Featured Shoes */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-blue-600 mb-8">
          Featured Footwear
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">AirFlex Sneakers</h3>
            <p className="text-gray-700 text-sm">
              Lightweight and breathable sneakers perfect for casual and athletic wear.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Urban Leather Boots</h3>
            <p className="text-gray-700 text-sm">
              Premium leather boots designed for durability and everyday urban style.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Classic Formal Loafers</h3>
            <p className="text-gray-700 text-sm">
              Elegant and comfortable loafers, ideal for office or formal events.
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">
          About StepUp Shoes
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Established in 2018, StepUp Shoes is committed to delivering both fashion and function through world-class footwear. With a focus on comfort, quality, and customer satisfaction, we offer a carefully curated selection that suits every lifestyle.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
