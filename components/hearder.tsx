"use client";

import { useState } from "react";
import NextLink from "next/link";
import clsx from "clsx";
import Image from "next/image";

export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  return (
    <>
      <header className="sticky top-0 left-0 z-50 w-full bg-black border-b dark:border-border-900">
        <div className="mx-auto flex w-[90%] max-w-[1330px] items-center justify-between py-4 md:w-[95%]">
          <NextLink href="/" className="flex items-center">
            <Image
              src="https://theappmarket.io/full-logo-light.png"
              alt="MarketPlace Logo"
              className="h-8 dark:hidden"
              width={160}
              height={50}
            />
            <Image
              src="https://theappmarket.io/full-logo-dark.svg"
              alt="MarketPlace Logo"
              className="hidden h-7 dark:flex"
              width={160}
              height={50}
            />
          </NextLink>

          <ul className="hidden lg:flex items-center space-x-8">
            <li>
              <NextLink
                href="/about"
                className={clsx(
                  "text-foreground hover:text-primary font-normal",
                  "data-[active=true]:font-medium data-[active=true]:text-primary"
                )}
              >
                About us
              </NextLink>
            </li>
            <li>
              <NextLink
                href="/blogs"
                className={clsx(
                  "text-foreground hover:text-primary font-normal",
                  "data-[active=true]:font-medium data-[active=true]:text-primary"
                )}
              >
                Blogs
              </NextLink>
            </li>
          </ul>

          <div className="flex items-center space-x-4">
            <a
              className="hidden md:block"
              href="https://www.producthunt.com/posts/theappmarket?embed=true&utm_source=badge-featured&utm_medium=badge&utm_souce=badge-theappmarket"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=943362&theme=dark"
                alt="Product Hunt Badge"
                height={100}
                width={200}
              />
            </a>

            <NextLink
              href="/login"
              className="hidden lg:flex items-center gap-2 rounded-xl border px-3 py-2 text-xs tracking-wide hover:border-border-700 hover:text-typography-100 dark:text-typography-200 md:px-5 md:py-2 md:text-base"
            >
              Login
            </NextLink>

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden text-typography-500 hover:text-typography-700 dark:text-typography-400 dark:hover:text-white"
              aria-label="Toggle Mobile Menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobileMenu"
          className="fixed inset-0 bg-black z-50 transform transition-transform duration-300 ease-in-out"
        >
          <div className="flex flex-col h-full p-4">
            <div className="flex justify-between items-center pb-4 border-b dark:border-border-900">
              <a href="/" className="flex items-center">
                <Image
                  src="https://theappmarket.io/full-logo-light.png"
                  alt="MarketPlace Logo"
                  className="flex dark:hidden h-8"
                  height={100}
                  width={200}
                />
                <Image
                  src="https://theappmarket.io/full-logo-dark.svg"
                  alt="MarketPlace Logo"
                  className="hidden dark:flex h-7"
                  height={100}
                  width={200}
                />
              </a>
              <button
                onClick={toggleMobileMenu}
                className="text-typography-500 hover:text-typography-700 dark:text-typography-400 dark:hover:text-white"
                aria-label="Close Mobile Menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col h-full justify-between px-4 mt-8">
              <div className="flex flex-col space-y-4">
                <a href="https://theappmarket.io/blogs" className="text-lg dark:text-typography-200">
                  Blogs
                </a>
                <a href="https://theappmarket.io/login" className="text-lg dark:text-typography-200">
                  Login
                </a>
              </div>

              <div className="flex items-center justify-center dark:bg-[#221d21] rounded-lg mt-2 px-2 mb-6 w-full">
                <a
                  className="w-full flex items-center justify-center"
                  href="https://www.producthunt.com/posts/theappmarket?embed=true&utm_source=badge-featured&utm_medium=badge&utm_souce=badge-theappmarket"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=943362&theme=dark"
                    alt="Product Hunt Badge"
                    height={100}
                    width={200}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
