"use client";

import Link from "next/link";

export const PhanDau = () => {
  return (
    <>
      {/* phần đầu */}
      <div className="mx-auto w-[90%] max-w-[1330px] md:w-[95%]">
        <div className="relative flex flex-col items-center justify-between md:flex-row">
          <div className="w-full md:w-[60%] z-10 md:pr-2">
            <h1 className="mt-10 text-4xl md:text-3xl lg:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white text-left">
              Premium React Native Templates That Just Work.
            </h1>
            <p className="mt-5 text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 text-left xl:max-w-[70%]">
              Transform your app idea into reality with our production-ready,
              cross-platform free and premium React Native templates and UI
              kits, built with Expo,{" "}
              <Link
                className="text-gray-500 hover:text-gray-400 transition-colors"
                href="https://gluestack.io/?utm_source=appmarket.io&utm_medium=referral"
              >
                gluestack
              </Link>{" "}
              (NativeWind), and TypeScript. They are designed for iOS, Android,
              and the web.
            </p>

            <div className="mt-8 mb-12 flex flex-col-reverse gap-4 md:mb-0 md:mt-10 md:flex-row">
              <button className="w-full md:w-auto px-6 py-3 text-sm lg:text-base border border-gray-600 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                Request Templates
              </button>
              <button className="w-full md:w-auto px-6 py-3 text-sm lg:text-base bg-purple-600 text-white border border-purple-600 rounded-lg hover:bg-purple-700 transition-colors">
                Browse Templates
              </button>
            </div>
          </div>

          {/* Video Desktop */}
          <div className="hidden md:flex items-center justify-center w-full md:w-[40%] lg:min-h-[500px]">
            <video autoPlay loop muted playsInline className="w-full h-auto">
              <source
                src="https://theappmarket.io/video/demo.mp4"
                type="video/mp4"
              />
              Your browser doesn't support video playback.
            </video>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 overflow-x-auto mt-3">
          <div className="flex items-center gap-3 lg:gap-5 min-w-max">
            <span className="text-gray-600 text-base lg:text-xl whitespace-nowrap">
              Built using
            </span>
            <span className="text-gray-900 dark:text-white text-base lg:text-lg font-medium whitespace-nowrap">
              Expo
            </span>
            <span className="w-[1px] h-7 bg-gray-600" />
            <span className="text-gray-900 dark:text-white text-base lg:text-lg font-medium whitespace-nowrap">
              gluestack
            </span>
            <span className="w-[1px] h-7 bg-gray-600" />
            <span className="text-gray-900 dark:text-white text-base lg:text-lg font-medium whitespace-nowrap">
              TypeScript
            </span>
          </div>

          <div className="flex items-center gap-3 lg:gap-5 min-w-max">
            <span className="text-gray-600 text-base lg:text-xl whitespace-nowrap">
              Designed for
            </span>
            <span className="text-gray-900 dark:text-white text-base lg:text-lg font-medium whitespace-nowrap">
              iOS
            </span>
            <span className="w-[1px] h-7 bg-gray-600" />
            <span className="text-gray-900 dark:text-white text-base lg:text-lg font-medium whitespace-nowrap">
              Android
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
