"use client";

import Link from "next/link";
import { useState } from "react";

export const PhanFAQs = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const faqs = [
    {
      question: "How do I purchase a React Native template and UI kit?",
      answer: (
        <p className="py-2">
          Purchasing a template and UI kit on theappmarket is simple and secure.
          Browse our collection of premium React Native themes and UI templates,
          select the one that fits your needs, and click the{" "}
          <span className="text-gray-400">Buy Template</span> button. After you
          check out, you will get instant access to download your React Native
          app theme and template. Then, you can start building your project
          right away.
        </p>
      ),
      id: "0",
    },
    {
      question: "What's included in a template purchase?",
      answer: (
        <>
          <p className="py-2">
            Each theme and UI template purchase from theappmarket provides you
            with a comprehensive package to accelerate your app development:
          </p>
          <ul className="list-disc pl-8">
            <li>
              <span className="text-gray-500">Source Code:</span> Access to the
              complete, production-ready codebase built with{" "}
              <Link
                className="text-gray-400 hover:text-gray-300 transition-colors"
                href="https://geekyants.com/hire-react-native-developers?utm_source=appmarket.io&utm_medium=referral"
              >
                React Native
              </Link>
              , Expo, and TypeScript, ensuring seamless cross-platform
              compatibility.
            </li>
            <li>
              <span className="text-gray-500">UI Components:</span> A suite of
              customizable UI components styled with NativeWind and{" "}
              <Link
                className="text-gray-400 hover:text-gray-300 transition-colors"
                href="https://gluestack.io/?utm_source=appmarket.io&utm_medium=referral"
              >
                gluestack-ui
              </Link>
              , allowing you to tailor the design to your brand's identity.
            </li>
            <li>
              <span className="text-gray-500">Documentation:</span> Detailed
              guides and documentation to assist you in setting up, customizing,
              and deploying your application efficiently.
            </li>
            <li>
              <span className="text-gray-500">Support:</span> Ongoing updates
              and access to our support community to help you navigate any
              challenges during development.
            </li>
          </ul>
          <p>
            This comprehensive package equips you with the tools needed to
            transform your app idea into a reality swiftly and effectively.
          </p>
        </>
      ),
      id: "1",
    },
    {
      question: "What licensing options are available?",
      answer: (
        <>
          <p className="py-2">
            We offer flexible licensing options to suit different needs:
          </p>
          <ul className="list-disc pl-8">
            <li>
              <span className="text-gray-500">Personal License:</span> Ideal for
              individual developers creating a single-end product.
            </li>
            <li>
              <span className="text-gray-500">Commercial License:</span> For
              businesses developing one commercial product.
            </li>
            <li>
              <span className="text-gray-500">Extended License:</span> Allows
              multiple end products and SaaS applications.
            </li>
            <li>
              <span className="text-gray-500">Enterprise License:</span>{" "}
              Includes unlimited products, white-labeling, and extended usage
              rights.
            </li>
          </ul>
          <p>
            Each license has detailed usage rights, so you can choose the one
            that best fits your project and deployment requirements.
          </p>
        </>
      ),
      id: "2",
    },
    {
      question: "Can I customize the templates?",
      answer: (
        <p className="py-2">
          Yes, our templates and UI kits are fully customizable to meet your
          unique requirements. They are built with React Native and TypeScript.
          You can easily modify colors, layouts, and features to align with your
          project's vision. Clear documentation is included. It will guide you
          through every step of the customization process and ensure a smooth
          and efficient experience.
        </p>
      ),
      id: "3",
    },
    {
      question: "Do you offer support for the React Native templates?",
      answer: (
        <p className="py-2">
          Yes, we provide comprehensive support with every template purchase.
          This guide covers installation and fixing build issues and bugs for
          your React Native app template. Our support team is available via
          email for quick help. For advanced needs like feature customization,
          third-party tool integration, or app scaling, you can buy extra
          support hours. This ensures you have the help needed for a successful
          project launch.
        </p>
      ),
      id: "4",
    },
    {
      question: "How do I sell my template on the marketplace?",
      answer: (
        <p className="py-2">
          To sell your template on theappmarket, click the{" "}
          <span className="text-gray-400">Sell Template</span> button and
          complete the submission process. Our team will review your template
          for code quality, design aesthetics, and functionality to ensure it
          meets our marketplace standards. Once approved, your template will be
          listed for purchase, allowing you to reach a wide audience of
          developers and businesses.
        </p>
      ),
      id: "5",
    },
    {
      question: "What are the technical requirements?",
      answer: (
        <>
          <p className="py-2">
            To work with our templates, you will need the following:
          </p>
          <ul className="list-disc pl-8">
            <li>
              <span className="text-gray-500">
                <Link
                  className="text-gray-400 hover:text-gray-300 transition-colors"
                  href="https://geekyants.com/hire-nodejs-developers?utm_source=theappamarket.io&utm_medium=referral"
                >
                  Node.js
                </Link>
                :
              </span>{" "}
              Latest LTS version for running and managing dependencies.
            </li>
            <li>
              <span className="text-gray-500">
                React Native Development Environment:
              </span>{" "}
              Set up for building iOS, Android, and web applications.
            </li>
            <li>
              <span className="text-gray-500">Expo CLI:</span> Required for
              templates built with Expo for streamlined development.
            </li>
            <li>
              <span className="text-gray-500">Android Studio/Xcode:</span>{" "}
              Essential for compiling and testing mobile applications on Android
              and iOS.
            </li>
            <li>
              <span className="text-gray-500">
                Basic Knowledge of React Native and TypeScript:
              </span>{" "}
              Understanding of these frameworks to customize and enhance the
              templates effectively.
            </li>
          </ul>
          <p>
            Each template comes with documentation. It will guide you through
            setup and development. This makes the process simple, even for those
            new to some of the tools.
          </p>
        </>
      ),
      id: "6",
    },
    {
      question: "Why Choose theappmarket for React Native Templates?",
      answer: (
        <p className="py-2">
          theappmarket offers top React Native templates to simplify app
          development. Our templates use advanced technologies like Expo,
          TypeScript, and NativeWind. This ensures easy customization and works
          across platforms. We have a variety, from mobile designs to complete
          React Native solutions. Our offerings suit developers, startups, and
          businesses seeking efficient tools. Additionally, we provide full
          support and regular updates. This makes theappmarket a reliable choice
          for React Native development.
        </p>
      ),
      id: "7",
    },
    {
      question: "What is React Native used for?",
      answer: (
        <p className="py-2">
          React Native is a powerful framework for building{" "}
          <Link
            className="text-gray-400 hover:text-gray-300 transition-colors"
            href="https://geekyants.com/solution/universal-and-cross-platform-app-development-services?utm_source=theappamarket.io&utm_medium=referral"
          >
            cross-platform
          </Link>{" "}
          applications for iOS, Android, and the web. It allows developers to
          create apps with a single codebase, reducing development time and
          effort while ensuring a{" "}
          <Link
            className="text-gray-400 hover:text-gray-300 transition-colors"
            href="https://geekyants.com/service/ui-ux-design-services?utm_source=theappamarket.io&utm_medium=referral"
          >
            consistent user experience
          </Link>
          . Leveraging React Native templates, like those on theappmarket, helps
          developers quickly design and deploy high-performance apps for diverse
          industries, including{" "}
          <Link
            className="text-gray-400 hover:text-gray-300 transition-colors"
            href="https://theappmarket.io/apps/finance-tracking-app"
          >
            finance
          </Link>
          ,{" "}
          <Link
            className="text-gray-400 hover:text-gray-300 transition-colors"
            href="https://theappmarket.io/apps/fitness-app"
          >
            healthcare
          </Link>
          , and{" "}
          <Link
            className="text-gray-400 hover:text-gray-300 transition-colors"
            href="https://theappmarket.io/apps/taxi-booking-app"
          >
            travel
          </Link>
          .
        </p>
      ),
      id: "8",
    },
    {
      question: "What is the difference between React and React Native?",
      answer: (
        <p className="py-2">
          React is a JavaScript library for building web application interfaces.
          In contrast, React Native is a framework that leverages React to
          develop mobile apps for iOS, Android, and the web. React focuses on
          dynamic web pages, while React Native adds features for mobile
          applications, making apps feel native across platforms.
          DevelopersSizing can use templates from theappmarket. These templates
          offer pre-built components and layouts, making mobile and web
          development easier.
        </p>
      ),
      id: "9",
    },
  ];

  return (
    <>
      {/* Phần FAQs */}
      <section className="mx-auto max-w-[1330px] w-[90%] md:w-[95%] mt-[120px]">
        <div className="flex flex-col xl:flex-row gap-8 md:gap-20">
          <div className="flex flex-col gap-2.5 xl:max-w-[480px]">
            <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white leading-10 md:leading-12">
              FAQs about React Native Templates and UI Kits
            </h3>
            <p className="text-base lg:text-xl text-gray-500 dark:text-gray-400">
              Find answers to your key questions{" "}
              <Link
                className="text-gray-400 hover:text-gray-300 transition-colors"
                href="https://theappmarket.io/about"
              >
                about theappmarket
              </Link>
              . Our Quick Insights section covers features, pricing, and more,
              giving you the information you need at a glance.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 flex-1">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="flex flex-col border-b border-gray-700 dark:border-gray-800 lg:px-4 py-4 gap-4"
              >
                {/* FAQ Button */}
                <button
                  className="flex flex-row justify-between items-start w-full transition-colors"
                  onClick={() => toggleItem(faq.id)}
                >
                  <h4 className="font-medium text-lg md:text-xl text-gray-900 dark:text-white text-left leading-7 md:leading-8">
                    {faq.question}
                  </h4>
                  <svg
                    className={`transition-transform duration-300 flex-shrink-0 mt-1 ${openId === faq.id ? "rotate-45" : ""}`}
                    fill="none"
                    height="24"
                    id={`icon-${faq.id}`}
                    viewBox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      fill="white"
                      height="2"
                      rx="1"
                      width="16"
                      x="4"
                      y="11"
                    />
                    <rect
                      className="origin-center transition-transform duration-300"
                      fill="white"
                      height="16"
                      rx="1"
                      width="2"
                      x="11"
                      y="4"
                    />
                  </svg>
                </button>

                {/* FAQ trả lời */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out text-base text-gray-600 dark:text-gray-400 leading-6 ${
                    openId === faq.id ? "max-h-[500px] py-2" : "max-h-0"
                  }`}
                  id={`answer-${faq.id}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
