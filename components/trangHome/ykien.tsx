"use client";

import Image from "next/image";

export const YKienTimKiem = () => {
  return (
    <>
{/* Ý kiến tìm kiếm */}
            <section className="mx-auto max-w-[1330px] md:w-[95%] mt-[120px]">
              <div className="bg-gradient-to-r from-[rgba(93,81,184,0.5)] to-[rgba(48,39,119,0.5)] rounded-none md:rounded-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-between lg:min-h-[485px] p-6 md:py-0 md:px-10 lg:py-0 lg:px-0">
                  <div className="w-full md:w-[60%] lg:w-[638px] lg:ml-[80px] xl:ml-[120px] flex flex-col gap-6 md:gap-8 lg:gap-12 items-center md:items-start text-center md:text-left py-6 md:py-8 lg:py-0">
                    <div className="flex flex-col gap-3 md:gap-4">
                      <h2 className="text-4xl lg:text-5xl xl:text-[54px] font-medium leading-[40px] lg:leading-[64.8px] text-typography-0">
                        Didn't find what you're
                        <br className="hidden xl:block" />
                        looking for?
                      </h2>
                      <p className="text-sm md:text-base xl:text-xl leading-[22px] md:leading-[26px] lg:leading-[32px] text-typography-50 lg:max-w-[400px] xl:max-w-[600px]">
                        Request a custom template tailored to your needs and
                        requirements.
                      </p>
                    </div>

                    <button className="w-full md:w-[202px] px-7 py-2 lg:py-3 rounded-lg bg-[#E6E6E6] text-black font-sfPro font-medium text-sm lg:text-base hover:bg-white transition-colors duration-200">
                      Request Template
                    </button>
                  </div>

                  <div className="hidden md:flex md:h-[350px] lg:h-[485px] relative items-end">
                    <Image
                      alt="Request Template"
                      className="w-auto h-[350px] lg:h-[450px] object-contain translate-y-[30px] mr-[80px] lg:mr-[120px]"
                      height={662}
                      src="https://theappmarket.io/images/fold4/fold4-right.png"
                      width={667}
                    />
                  </div>
                </div>
              </div>
            </section>
    </>
  );
};
