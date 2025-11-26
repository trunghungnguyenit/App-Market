"use client";

import Image from "next/image";
import Link from "next/link";

const ChiTietSanPham = () => {
  const carouselData = [
    {
      title: "Dashboard",
      screens: 3,
      images: [
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/home.webp",
          alt: "Dashboard Home",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/home-2.webp",
          alt: "Dashboard Home 2",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/explore.webp",
          alt: "Dashboard Explore",
        },
      ],
    },
    {
      title: "Journey and Profile",
      screens: 5,
      images: [
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/journey.webp",
          alt: "Journey",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/journey-2.webp",
          alt: "Journey 2",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/journey-3.webp",
          alt: "Journey 3",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/profile.webp",
          alt: "Profile",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/dashboard/profile-2.webp",
          alt: "Profile 2",
        },
      ],
    },
    {
      title: "Music Player",
      screens: 4,
      images: [
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/music-player/music.webp",
          alt: "Music Player",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/music-player/music-player-2.webp",
          alt: "Music Player 2",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/music-player/music-player-3.webp",
          alt: "Music Player 3",
        },
        {
          src: "https://theappmarket.io/images/meditation-app/preview-screens/music-player/music-player.webp",
          alt: "Music Player 4",
        },
      ],
    },
  ];

  const FeatureItem = ({ text }) => (
    <div className="flex flex-row space-x-2">
      <svg fill="none" height="25" viewBox="0 0 24 25" width="24">
        <path
          d="M12 21.5C16.9706 21.5 21 17.4706 21 12.5C21 7.52944 16.9706 3.5 12 3.5C7.02944 3.5 3 7.52944 3 12.5C3 17.4706 7.02944 21.5 12 21.5Z"
          stroke="#535252"
          strokeWidth="2"
        />
        <path d="M8 12.5L11 15.5L16 9.5" stroke="#535252" strokeWidth="2" />
      </svg>
      <p className="dark:text-typography-500">{text}</p>
    </div>
  );

  const TechCard = ({ logo, name, version, banner, features = [] }) => (
    <div className="flex flex-col rounded-2xl border border-[#FFFFFF1F] p-8">
      <div className="flex flex-row items-center space-x-2.5">
        <div className="p-2.5 dark:bg-[#272625] rounded-lg w-11 h-11 flex justify-center items-center">
          <Image alt={`${name} logo`} height={32} src={logo} width={32} />
        </div>
        <div className="flex justify-between w-full items-center">
          <h4 className="dark:text-typography-0 text-xl font-semibold">
            {name}
          </h4>
          {version && (
            <div className="rounded-full py-1 px-4 border border-[#272624]">
              <span className="text-[#8C8C8C] font-sfPro leading-8 text-xl font-normal">
                {version}
              </span>
            </div>
          )}
        </div>
      </div>
      {banner && (
        <Image
          alt={`${name} banner`}
          className="h-[70px] mx-auto mt-4"
          height={70}
          src={banner}
          width={200}
        />
      )}
      {features.length > 0 && (
        <div className="space-y-1 mt-6">
          {features.map((item, idx) => (
            <FeatureItem key={idx} text={item} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Phần đầu */}
      <div className="relative flex flex-col items-center justify-center w-[90%] md:w-[80%] max-w-[1330px] mx-auto lg:flex-row after:absolute after:left-5 after:right-5 after:-bottom-1 after:h-1 after:blur-sm after:bg-gradient-to-r after:from-[#12A4F405] after:via-[#12A4F450] after:to-[#12A4F405]">
        <div className="lg:w-1/2">
          <div className="relative flex flex-col gap-5 py-[50px] sm:py-20 lg:py-[100px] 2xl:py-[150px]">
            <div className="px-5 py-1.5 text-sm lg:text-lg font-light leading-7 text-white bg-white/5 rounded-full w-fit border border-white/10">
              <p>Bring your business to the best scale</p>
            </div>

            <h1 className="font-sfPro text-5xl xl:text-6xl font-semibold tracking-tight leading-[1.2] xl:leading-[1.1] text-[#F5F5F5]">
              <span className="block">React Native</span>
              <span className="text-[#12A4F4]">Meditation App</span>
              <span>UI Template</span>
            </h1>

            <p className="text-lg sm:text-xl xl:text-2xl font-light text-[#8C8C8C] leading-normal xl:max-w-[90%]">
              A stunningly designed React Native meditation app template & UI
              kit that aims to give users a tranquil, engaging experience.
              Whether it’s guided meditation, sleep therapy, or mindfulness
              exercises, this UI template provides the perfect foundation for a
              seamless{" "}
              <a
                className="text-white hover:text-[#BFBFBF] transition-colors duration-200"
                href="https://theappmarket.io/apps/fitness-app"
                rel="noopener noreferrer"
                target="_blank"
              >
                wellness app
              </a>
              .
            </p>

            <div className="flex flex-wrap items-center gap-4 xl:gap-11">
              <Image
                alt="React Native"
                height={30}
                src="https://theappmarket.io/svg/meditation-app/hero/react-native-logo.svg"
                width={30}
              />
              <Image
                alt="Expo"
                height={30}
                src="https://theappmarket.io/svg/meditation-app/hero/expo-logo.svg"
                width={30}
              />
              <Image
                alt="Gluestack"
                height={30}
                src="https://theappmarket.io/svg/meditation-app/hero/gluestack-logo.svg"
                width={30}
              />
            </div>

            <div className="flex flex-col gap-4 mt-6 lg:flex-row">
              <Link
                className="w-full xl:w-[220px] flex items-center justify-center gap-2 px-5 py-2 text-sm sm:text-base text-white rounded-xl bg-[#12A4F4]"
                href="/"
              >
                Buy Now at <span className="text-sm text-gray-100">$99.00</span>
                <Image
                  alt="arrow"
                  className="hidden xl:block"
                  height={20}
                  src="https://theappmarket.io/images/hero/right-arrow.svg"
                  width={20}
                />
              </Link>

              <button className="w-full xl:w-[220px] px-4 py-2 text-sm sm:text-base text-white rounded-xl bg-gradient-to-bl from-[#262626] to-[#151617]">
                Get It Customized
              </button>
            </div>
          </div>
        </div>

        {/* Video */}
        <div className="flex flex-1 items-center justify-center lg:w-[240px] h-[360px]">
          <video autoPlay loop muted playsInline>
            <source
              src="https://theappmarket.io/video/meditation-app/demo.mp4"
              type="video/mp4"
            />
            Your browser doesn't support video playback.
          </video>
        </div>
      </div>

      {/* Chức năng cốt lõi */}
      <section className="py-10 md:py-32 max-w-[1330px] w-[90%] md:w-[80%] mx-auto">
        <div className="flex items-center gap-5 mb-8">
          <div className="h-1 w-10 sm:w-28 bg-primary dark:bg-[#12A4F4]" />
          <span className="text-sm lg:text-xl uppercase tracking-widest dark:text-[#E5E5E5] leading-[48px] lg:leading-[54px] font-roboto">
            Core Functionalities
          </span>
        </div>
        <div className="grid xl:grid-cols-2 gap-10 xl:gap-20">
          <h2 className="text-4xl md:text-5xl font-bold font-roboto dark:text-[#E5E5E5] leading-snug md:leading-[67px]">
            Technically Optimized for Superior User Experience
          </h2>

          <div>
            <p className="text-lg md:text-xl dark:text-[#A3A3A3] leading-relaxed font-roboto">
              Designed with user engagement at its core, this React Native
              meditation app template empowers you to create a meditation
              experience that keeps users coming back. From soothing visuals to
              seamless functionality, every element is crafted to make
              mindfulness accessible, enjoyable, and habit-forming.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between max-w-[1440px] mx-auto mt-10">
          <div className="flex-1 flex flex-col p-10 gap-4 relative md:border-r md:border-white/30 border-opacity-30">
            <div className="text-4xl lg:text-6xl font-bold text-center dark:text-[#12A4F4]">
              10+
            </div>
            <div className="text-xl lg:text-2xl font-bold text-center dark:text-[#12A4F4]">
              screens
            </div>
          </div>
          <div className="flex-1 flex flex-col p-10 gap-4 relative md:border-r md:border-white/30 border-opacity-30">
            <div className="text-4xl lg:text-6xl font-bold text-center dark:text-[#12A4F4]">
              20+
            </div>
            <div className="text-xl lg:text-2xl font-bold text-center dark:text-[#12A4F4]">
              Components
            </div>
          </div>
          <div className="flex-1 flex flex-col p-10 gap-4 relative">
            <div className="text-4xl lg:text-6xl font-bold text-center dark:text-[#12A4F4]">
              100%
            </div>
            <div className="text-xl lg:text-2xl font-bold text-center dark:text-[#12A4F4]">
              Customizable
            </div>
          </div>
        </div>

        {/*Chú ý: Thiếu hình di động */}
      </section>

      {/* Xem trước hình ảnh */}
      <section className="py-20 md:py-32 bg-white dark:bg-black">
        <div className="max-w-6xl w-11/12 md:w-4/5 mx-auto">
          <div className="flex items-center gap-5">
            <div className="h-0.5 w-10 sm:w-28 bg-[#12A4F4]" />
            <span className="text-sm lg:text-xl uppercase tracking-wider text-gray-800 dark:text-gray-200 font-roboto">
              SCREEN PREVIEW
            </span>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-20 mt-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 leading-tight font-roboto">
              Meditation App UI Kit Preview
            </h2>
            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-roboto">
              Take a closer look at the thoughtfully designed interfaces that
              shape the user experience in our app for meditation. Effortlessly
              navigate through essential screens designed for smooth
              interaction, intuitive functionality, and seamless usability.
            </p>
          </div>
        </div>

        <div className="mt-24 space-y-24">
          {carouselData.map((section, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-6 max-w-6xl w-11/12 md:w-4/5 mx-auto">
                <div>
                  <h3 className="text-2xl md:text-4xl font-bold text-gray-700 dark:text-gray-200 font-sfPro">
                    {section.title}
                  </h3>
                  <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 mt-1">
                    {section.screens} screens
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    disabled
                    className="p-3 rounded-full bg-[#272625] text-white opacity-40 cursor-not-allowed"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 19l-7-7 7-7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                  <button
                    disabled
                    className="p-3 rounded-full bg-[#272625] text-white opacity-40 cursor-not-allowed"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 5l7 7-7 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="max-w-6xl w-full lg:w-4/5 mx-auto">
                <div className="flex overflow-x-scroll scroll-smooth gap-6 scrollbar-hide">
                  {section.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="flex-none border border-[#272624] rounded-xl overflow-hidden"
                    >
                      <Image
                        alt={image.alt}
                        className="h-[300px] md:h-[400px] lg:h-[500px] object-cover rounded-lg shadow-md"
                        height={100}
                        src={image.src}
                        width={200}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hãy thử ngay tại Expo Go! */}
      <section className="max-w-[1330px] w-[90%] md:w-[80%] mx-auto">
        <div className="p-10 pt-9 flex flex-col lg:flex-row items-center lg:items-end xl:items-start gap-10 md:gap-12 lg:gap-5 rounded-2xl bg-[linear-gradient(90deg,#111B24_0%,#172838_50.5%,#111B24_100%)]">
          <div className="flex flex-col gap-5 lg:flex-1 items-center lg:items-start">
            <h1 className="text-3xl lg:text-4xl font-semibold font-roboto text-white dark:text-typography-100">
              Try It Now in Expo Go!
            </h1>
            <span className="text-base lg:text-xl font-roboto text-gray-300 dark:text-[#AEB5C1] leading-6">
              Scan the QR code with the ExpoGo app on your phone.
            </span>
            <div className="flex flex-col gap-3 w-full">
              <Link
                className="px-4 py-2 text-center rounded-md border border-primary-500 bg-white text-primary-500 lg:max-w-[300px]"
                href="#"
              >
                Get the template
              </Link>
              <button className="px-4 py-2 text-center rounded-md border border-primary-500 bg-primary-500 text-white md:hidden">
                Open in Expo
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 lg:items-end lg:min-w-[50%]">
            <Image
              alt="qr-code"
              className="w-[180px] h-[180px] xl:w-[227px] xl:h-[227px] rounded-xl"
              height={227}
              src="https://theappmarket.io/images/meditation-app/qr/code.png"
              width={227}
            />
            <div className="flex flex-col gap-5 md:justify-end lg:justify-start">
              <div className="flex flex-col gap-1.5 items-center">
                <span className="text-xl font-roboto text-gray-200 dark:text-[#C8C8C8] leading-6">
                  Scan the QR code
                </span>
                <span className="text-base font-roboto text-gray-300 dark:text-[#B6AEC1] leading-6">
                  Available in
                </span>
              </div>
              <Image
                alt="expo-go-platforms"
                className="w-[180px] xl:w-[220px]"
                height={60}
                src="https://theappmarket.io/images/meditation-app/qr/platforms.png"
                width={220}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Công nghệ STACK */}
      <section className="py-20 md:py-[120px] max-w-[1330px] w-[90%] md:w-[80%] mx-auto">
        {/* Section Label */}
        <div className="flex items-center gap-5 mb-10">
          <div className="h-1 w-10 sm:w-28 dark:bg-[#12A4F4]" />
          <span className="text-sm lg:text-xl uppercase tracking-[3px] dark:text-[#E5E5E5] font-roboto leading-[48px] lg:leading-[54px]">
            TECH STACK
          </span>
        </div>

        {/* Title and Description */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-20 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-roboto dark:text-[#E5E5E5] leading-[1.3] md:leading-[67px]">
            Built with Modern Technologies
          </h2>
          <p className="text-lg md:text-xl dark:text-[#A3A3A3] leading-relaxed font-roboto">
            Our React Native Meditation App UI template and theme is powered by
            a state-of-the-art tech stack that guarantees scalability, optimal
            performance, and efficiency. Built with React Native and Expo, it
            allows for seamless{" "}
            <a
              className="text-white hover:text-[#BFBFBF] transition-colors duration-200"
              href="https://geekyants.com/solution/universal-and-cross-platform-app-development-services?utm_source=theappmarket.io&utm_medium=referral"
            >
              cross-platform deployment
            </a>
            , while its use of TypeScript, Tailwind CSS, and{" "}
            <a
              className="text-white hover:text-[#BFBFBF] transition-colors duration-200"
              href="https://gluestack.io/?utm_source=theappmarket.io&utm_medium=referral"
            >
              gluestack-ui
            </a>{" "}
            offers a contemporary, responsive user interface with more style
            options for any Meditation App.
          </p>
        </div>

        {/* CORE TECHNOLOGIES */}
        <div className="space-y-16">
          <div>
            <div className="flex flex-row items-center space-x-6">
              <div className="p-2.5 dark:bg-[#272625] rounded-lg">
                <Image
                  alt="Core Technologies"
                  height={32}
                  src="https://theappmarket.io/images/fold3/feature-logo-bnw.svg"
                  width={32}
                />
              </div>
              <h3 className="dark:text-white text-2xl lg:text-[32px] font-semibold">
                Core Technologies
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8">
              <TechCard
                banner="https://theappmarket.io/images/fold3/react-native-banner-bnw.png"
                logo="https://theappmarket.io/images/fold3/react-logo-bnw.svg"
                name="React Native"
                version="0.76"
              />
              <TechCard
                banner="https://theappmarket.io/images/fold3/expo-banner-bnw.png"
                logo="https://theappmarket.io/images/fold3/react-logo-bnw.svg"
                name="Expo"
                version="SDK 52"
              />
              <TechCard
                banner="https://theappmarket.io/images/fold3/typescript-banner-bnw.png"
                logo="https://theappmarket.io/images/fold3/react-logo-bnw.svg"
                name="TypeScript"
                version="5.3"
              />
            </div>
          </div>

          {/* UI & Dev Experience */}
          <div>
            <div className="flex flex-row items-center space-x-6">
              <div className="p-2.5 dark:bg-[#272625] rounded-lg">
                <Image
                  alt="UI & Development Experience"
                  height={32}
                  src="https://theappmarket.io/images/fold3/feature-logo-bnw.svg"
                  width={32}
                />
              </div>
              <h3 className="dark:text-white text-2xl lg:text-[32px] font-semibold">
                UI & Development Experience
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
              <TechCard
                features={[
                  "Universal styling solution",
                  "Platform-specific adaptations",
                  "Dark mode support",
                ]}
                logo="https://theappmarket.io/images/fold3/react-logo-bnw.svg"
                name="NativeWind (Tailwind CSS)"
              />
              <TechCard
                features={[
                  "Accessible components",
                  "Customizable design system",
                  "Dark mode ready",
                ]}
                logo="https://theappmarket.io/images/fold3/react-logo-bnw.svg"
                name="gluestack-ui"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChiTietSanPham;
