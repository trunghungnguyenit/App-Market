"use client";

import Image from "next/image";

export const CongNghe = () => {
  const sections = [
    {
      title: "Core Technologies",
      items: [
        {
          name: "React Native",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: [
            "Cross-platform development",
            "Native performance",
            "Hot reload enabled",
          ],
        },
        {
          name: "Expo",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: ["Rapid development", "Easy deployment", "Built-in features"],
        },
        {
          name: "TypeScript",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: ["Type safety", "Better tooling", "Enhanced productivity"],
        },
      ],
    },
    {
      title: "UI & Styling",
      items: [
        {
          name: "NativeWind(Tailwind CSS)",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: [
            "Universal styling solution",
            "Platform-specific adaptations",
            "Dark mode support",
          ],
        },
        {
          name: "gluestack-ui",
          icon: "https://theappmarket.io/images/fold3/gluestack.svg",
          noibat: [
            "Accessible components",
            "Customizable design system",
            "Dark mode ready",
          ],
        },
      ],
    },
    {
      title: "Development Experience",
      items: [
        {
          name: "Developer Tools",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: [
            "Hot reload enabled",
            "Dev client support",
            "Performance monitoring",
          ],
        },
        {
          name: "Package Management",
          icon: "https://theappmarket.io/images/fold3/react-logo-bnw.svg",
          noibat: [
            "pnpm workspace ready",
            "Automated dependency updates",
            "Version control optimized",
          ],
        },
      ],
    },
  ];

  return (
    <>
      {/* Phần công nghệ */}
      <div className="w-full mt-[120px]">
        <div className="flex flex-col mx-auto max-w-[1330px] w-[90%] md:w-[95%]">
          <div className="flex flex-col items-start text-left gap-4 mb-10">
            <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-white font-semibold">
              Built with Modern Technologies
            </h2>
            <p className="text-gray-600 text-base max-w-[800px]">
              Transform your app development experience with our carefully
              curated tech stack that ensures reliability, type safety, and
              cross-platform excellence.
            </p>
          </div>

          <div className="w-full mb-5 rounded-2xl bg-gray-800 px-[6%]">
            <Image
              alt="Technology Stack"
              className="w-full h-auto"
              height={200}
              src="https://theappmarket.io/images/fold3/banner.webp"
              width={200}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 xl:gap-12 mt-5">
            {sections.map((section, index) => (
              <div key={index} className="flex flex-col gap-6">
                <h3 className="font-medium text-2xl xl:text-3xl text-gray-900 dark:text-white text-center md:text-left">
                  {section.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">
                  {section.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex gap-4 p-4 rounded-xl border border-gray-700"
                    >
                      <div className="flex items-center justify-center bg-gray-700 rounded-lg p-2 w-9 h-9 xl:w-12 xl:h-12">
                        <Image
                          alt={item.name}
                          className="h-5 w-5 xl:h-6 xl:w-6"
                          height={20}
                          src={item.icon}
                          width={20}
                        />
                      </div>
                      <div className="text-left">
                        <h4 className="font-medium text-lg xl:text-xl text-gray-900 dark:text-white mb-2">
                          {item.name}
                        </h4>
                        <ul className="space-y-1">
                          {item.noibat.map((highlight, highlightIndex) => (
                            <li
                              key={highlightIndex}
                              className="flex items-center gap-2 text-sm xl:text-base text-gray-400"
                            >
                              <Image
                                alt="check"
                                className="w-3.5 h-3.5 xl:w-4 xl:h-4"
                                height={14}
                                src="https://theappmarket.io/images/fold3/pointer.png"
                                width={14}
                              />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
