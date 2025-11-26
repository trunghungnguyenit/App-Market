"use client";

export const MucLuc = () => {
  return (
    <>
      {/* Mục lục */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
        <p className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white leading-10 md:leading-12 max-w-[800px]">
          Explore Our Collection of Free & Premium React Native UI Kits
        </p>

        <div className="flex items-center gap-4 w-full md:w-auto justify-between">
          <span
            className="text-gray-500 text-lg lg:text-xl whitespace-nowrap"
            id="template-count"
          >
            10 Templates
          </span>

          <div className="relative flex-none">
            <select
              className="w-full md:w-auto bg-white dark:bg-black text-gray-600 dark:text-gray-300 border border-gray-600 rounded-lg px-4 py-2 pr-10 min-w-[160px] md:min-w-[180px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-600 text-base lg:text-lg"
              id="template-filter"
            >
              <option value="all">All Templates</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
              <option value="coming_soon">Coming Soon</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};
