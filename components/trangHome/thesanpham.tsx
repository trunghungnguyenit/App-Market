"use client";

import Image from "next/image";
import Link from "next/link";

export const SanPham = () => {
  const cards = [
    {
      icon: "https://theappmarket.io/storage/products/images/Iv9doHwUzNJZJzGHEX1GrCdyPjlmV401ToXdFxW8.png",
      title: "Meditation App",
      desc: "Our react native meditation app template helps you find your inner peace. It features guided sessions, progress tracking, and customizable meditation timers for a complete mindfulness experience.",
      price: "$99.00",
      status: "",
      href: "/chitietsanpham",
      btn: "Buy now",
    },
    {
      icon: "https://theappmarket.io/storage/products/images/C5yJgRXspuC4rQ4gmIlSQHHKCxxtaXMipF5m1Dpz.png",
      title: "Weather App",
      desc: "Keep users updated with precise weather forecasts using our free weather app template. Includes detailed weather data, location-specific updates, and stunning visual representations of current conditions.",
      price: "$0.00",
      status: "Free",
      href: "/chitietsanpham/weather-app",
    },
    {
      icon: "https://theappmarket.io/storage/products/images/XbHaZjd1VUWbxNCkqXN79u1iSUBLnzDFlUpEZQ3p.png",
      title: "Fitness App",
      desc: "Help users achieve their fitness goals with workout tracking, progress monitoring, and customisable training plans. It seamlessly integrates with health APIs for a comprehensive fitness experience.",
      price: "",
      status: "",
      href: "/chitietsanpham/fitness-app",
      sapramat: "Coming Soon",
      btn: "",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap gap-5 justify-center xl:justify-start mt-10 px-4">
        {cards.map((card, index) => (
          <Link
            key={index}
            className="w-full md:max-w-[330px] lg:max-w-[430px]"
            href={card.href}
          >
            <div className="flex flex-col gap-2 w-full h-full border border-gray-700 rounded-2xl hover:border-gray-500 transition">
              {/* thẻ hình ảnh */}
              <div className="bg-gradient-to-b from-transparent to-[#260A3F33] p-4 pb-1 min-h-[200px] lg:min-h-[240px] flex items-center justify-center">
                <Image
                  alt={card.title}
                  className="w-full h-auto object-contain rounded-lg"
                  height={40}
                  src={card.icon}
                  width={200}
                />
              </div>

              {/* thẻ Nội dung */}
              <div className="flex flex-col gap-2 p-4 pt-2 min-h-[180px] md:min-h-[200px]">
                <div className="flex justify-between items-center">
                  <div className="font-medium text-lg text-gray-200">
                    {card.title}
                  </div>
                </div>

                <div className="text-base text-gray-400 flex-grow">
                  {card.desc}
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-2">
                    {card.price && (
                      <span className="font-medium text-2xl text-gray-200">
                        {card.price}
                      </span>
                    )}
                    {card.status && (
                      <div className="bg-green-900 text-white text-xs px-4 py-1 rounded-full h-[27px] flex items-center">
                        {card.status}
                      </div>
                    )}
                    {card.sapramat && (
                      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-purple-200 text-xs px-4 py-1 rounded-full h-[27px] flex items-center">
                        {card.sapramat}
                      </div>
                    )}
                  </div>

                  {card.btn && (
                    <button className="px-7 h-12 rounded-lg font-medium text-lg text-gray-300 hover:text-white active:text-gray-400 hover:bg-gray-700 transition">
                      {card.btn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};
