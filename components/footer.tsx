// components/Footer.tsx
"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

interface FormMessage {
  text: string;
  type: "success" | "error" | "";
}

// Phần Modal Hỗ trợ
const SupportModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <div
      aria-labelledby="modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex justify-center items-center"
      id="support-modal"
      role="dialog"
    >
      {/* Phông nền */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gray-950/75 backdrop-blur-sm transition-opacity"
        role="button"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onClose();
          }
        }}
      />
    </div>
  );
};

// Phần Mục Bản tin
const NewsletterSection = ({
  onSubmit,
  message,
}: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  message: FormMessage;
}) => (
  <div className="flex relative items-center w-screen mt-20 lg:mt-20">
    <div
      className="flex flex-col lg:flex-row lg:items-center justify-between max-w-[1330px] w-[90%] md:w-[95%] mx-auto py-12 border-b dark:border-[#414141]"
      id="newsletter-section"
    >
      <div className="flex flex-col gap-3 lg:max-w-[800px]">
        <h1 className="dark:text-typography-0 text-3xl md:text-4xl leading-[40px] md:leading-[48px] font-medium">
          Stay Updated on the Latest UI Templates and Features
        </h1>
        <p className="dark:text-typography-500 text-lg lg:max-w-[500px] xl:max-w-[600px] leading-[1.3]">
          Be the first to know about new React Native UI templates and kits,
          features, special promotions and exclusive offers by joining our
          newsletter.
        </p>
      </div>
      <form
        className="flex flex-row lg:flex-col gap-4 w-full lg:max-w-[400px] flex-1 mt-5 lg:mt-0"
        onSubmit={onSubmit}
      >
        <input
          required
          className="bg-[#272625] py-3.5 px-6 rounded-xl w-full flex-1 md:w-auto text-typography-200 dark:placeholder:text-typography-400 border-0 font-roboto font-normal text-[18px] leading-[21.09px]"
          name="email"
          placeholder="Enter your email"
          type="email"
        />
        {message.text && (
          <p
            className={`text-sm ${message.type === "success" ? "text-green-500" : "text-red-500"}`}
          >
            {message.text}
          </p>
        )}
        <button
          className="bg-[linear-gradient(118.3deg,#5D51B8_0.79%,#302777_104.39%)] dark:text-[#DBE0FF] py-3 px-3 max-lg:px-5 lg:py-5 justify-center rounded-xl text-semibold text-base leading-4"
          type="submit"
        >
          <Image
            alt="Submit"
            className="w-5 h-5 md:hidden"
            height={20}
            src="https://theappmarket.io/images/hero/right-arrow.svg"
            width={20}
          />
          <span className="hidden md:block">Join our Newsletter</span>
        </button>
      </form>
    </div>
  </div>
);

// Phần Liên kết Mạng xã hội
const SocialLinks = () => (
  <div className="flex flex-row items-center gap-0.5 -ml-1.5">
    {[
      {
        href: "https://www.instagram.com/theappmarket.io/",
        alt: "Instagram Icon",
        src: "https://theappmarket.io/svg/footer/instagram.svg",
      },
      {
        href: "https://www.linkedin.com/company/theappmarket/",
        alt: "LinkedIn Icon",
        src: "https://theappmarket.io/svg/footer/linkedIn.svg",
      },
      {
        href: "https://www.youtube.com/@theappmarket-io",
        alt: "YouTube Icon",
        src: "https://theappmarket.io/svg/footer/youtube.svg",
      },
      {
        href: "https://discord.gg/v8cr49PdnG",
        alt: "Discord Icon",
        src: "https://theappmarket.io/svg/footer/discord.svg",
      },
      {
        href: "https://x.com/theappmarket",
        alt: "X Icon",
        src: "https://theappmarket.io/svg/footer/x.svg",
      },
    ].map((link, index) => (
      <a
        key={index}
        className="cursor-pointer flex items-center justify-center p-1"
        href={link.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Image
          alt={link.alt}
          className="w-6 h-6"
          height={24}
          src={link.src}
          width={24}
        />
      </a>
    ))}
  </div>
);

// Phần Liên kết mục lục
const FooterLinks = ({ onSupportClick }: { onSupportClick: () => void }) => (
  <div className="flex flex-row flex-wrap gap-6 sm:gap-10 w-full">
    {/* Liên kết Pháp lý */}
    <div className="flex flex-col items-start space-y-1 flex-1">
      <h3 className="dark:text-[#A3A3A3] text-lg md:text-xl mb-4">Legals</h3>
      <div className="flex flex-col gap-2">
        <a href="/legals/terms-and-conditions">
          <p className="dark:text-typography-200 text-sm md:text-base">Terms</p>
        </a>
        <a href="/legals/privacy-policy">
          <p className="dark:text-typography-200 text-sm md:text-base">
            Privacy Policy
          </p>
        </a>
        <a href="/legals/cookie-policy">
          <p className="dark:text-typography-200 text-sm md:text-base">
            Cookie Policy
          </p>
        </a>
      </div>
    </div>
    {/* Liên kết Liên hệ */}
    <div className="flex flex-col items-start space-y-1 flex-1">
      <h3 className="dark:text-[#A3A3A3] text-lg md:text-xl mb-4">Contact</h3>
      <div className="flex flex-col gap-2">
        <button onClick={onSupportClick}>
          <p className="dark:text-typography-200 text-sm md:text-base">
            Support
          </p>
        </button>
      </div>
    </div>
    {/* Liên kết */}
    <div className="flex flex-col items-start space-y-1 flex-1">
      <h3 className="dark:text-[#A3A3A3] text-lg md:text-xl mb-4">Links</h3>
      <div className="flex flex-col gap-2">
        <a href="/about">
          <p className="dark:text-typography-200 text-sm md:text-base">
            About Us
          </p>
        </a>
      </div>
    </div>
  </div>
);

// Phần Chân trang
export const Footer = () => {
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [message, setMessage] = useState<FormMessage>({ text: "", type: "" });

  const openSupportModal = () => setIsSupportModalOpen(true);
  const closeSupportModal = () => {
    setIsSupportModalOpen(false);
    setMessage({ text: "", type: "" });
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
  };

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage({ text: "", type: "" });

    const form = event.target as HTMLFormElement;
    const email = form.email.value.trim();

    if (!email) {
      setMessage({ text: "Please provide your email", type: "error" });

      return;
    }

    if (!validateEmail(email)) {
      setMessage({ text: "Please enter a valid email address", type: "error" });

      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Giả lập API call
      setMessage({
        text: "Successfully subscribed to the newsletter!",
        type: "success",
      });
      form.reset();
    } catch (error) {
      setMessage({
        text: "Failed to subscribe. Please try again later.",
        type: "error",
      });
    }
  };

  return (
    <footer className="font-sfPro">
      <SupportModal isOpen={isSupportModalOpen} onClose={closeSupportModal} />
      <NewsletterSection message={message} onSubmit={handleNewsletterSubmit} />
      <div className="max-w-[1330px] w-[90%] md:w-[95%] mx-auto py-12 mb-20">
        <div className="flex flex-col md:flex-row gap-10 md:gap-0">
          {/* Bố cục cho Mobile */}
          <div className="flex flex-col gap-12 xl:hidden w-full">
            <FooterLinks onSupportClick={openSupportModal} />
            <div className="flex flex-col md:flex-row md:justify-between w-full gap-12">
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <a className="flex items-center max-w-fit" href="/">
                  <Image
                    alt="Market Place Logo"
                    className="flex dark:hidden"
                    height={100}
                    src="https://theappmarket.io/full-logo-light.png"
                    width={300}
                  />
                  <Image
                    alt="Market Place Logo"
                    className="hidden dark:flex"
                    height={100}
                    src="https://theappmarket.io/full-logo-dark.svg"
                    width={300}
                  />
                </a>
                <h4 className="font-sfPro text-typography-600 text-xl">
                  Premium React Native Templates
                </h4>
              </div>
              <div className="flex flex-col items-start gap-5">
                <span className="flex flex-row items-center gap-1 text-sm text-left dark:text-[#DBE0FF] font-normal">
                  Created by
                  <a
                    href="https://geekyants.com/?utm_source=appmarket.io&utm_medium=referral&utm_campaign=partnership_domain"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Image
                      alt="GeekyAnts Logo"
                      height={30}
                      src="https://theappmarket.io/svg/footer/geekyants-logo.svg"
                      width={100}
                    />
                  </a>
                </span>
                <SocialLinks />
              </div>
            </div>
          </div>

          {/* Bố cục cho Desktop */}
          <div className="hidden xl:flex flex-row w-full justify-between">
            <div className="flex flex-col gap-2 w-[35%]">
              <a className="flex items-center max-w-fit" href="/">
                <Image
                  alt="Market Place Logo"
                  className="flex dark:hidden"
                  height={100}
                  src="https://theappmarket.io/full-logo-light.png"
                  width={300}
                />
                <Image
                  alt="Market Place Logo"
                  className="hidden dark:flex"
                  height={100}
                  src="https://theappmarket.io/full-logo-dark.svg"
                  width={300}
                />
              </a>
              <h4 className="font-sfPro text-typography-600 text-xl">
                Premium React Native Templates
              </h4>
            </div>
            <div className="flex flex-row gap-32">
              <FooterLinks onSupportClick={openSupportModal} />
            </div>
            <div className="flex flex-col items-end gap-5">
              <span className="flex flex-row items-center gap-1 md:text-base text-sm text-left dark:text-[#DBE0FF] font-normal">
                Created by
                <a
                  href="https://geekyants.com/?utm_source=appmarket.io&utm_medium=referral&utm_campaign=partnership_domain"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Image
                    alt="GeekyAnts Logo"
                    height={30}
                    src="https://theappmarket.io/svg/footer/geekyants-logo.svg"
                    width={100}
                  />
                </a>
              </span>
              <div className="hidden md:flex flex-row items-center gap-0.5">
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
