"use client";

import { PhanDau } from "@/components/trangHome/phandau";
import { MucLuc } from "@/components/trangHome/mucluc";
import { SanPham } from "@/components/trangHome/thesanpham";
import { CongNghe } from "@/components/trangHome/congnghe";
import { YKienTimKiem } from "@/components/trangHome/ykien";
import { PhanFAQs } from "@/components/trangHome/phanFAQs";

export default function Home() {
  return (
    <div className="flex flex-col py-8 md:px-4 md:py-0">
      {/* phần đầu */}
      <PhanDau />

      {/* phần thân */}
      <div className="mx-auto w-[90%] max-w-[1330px] md:w-[95%]">
        {/* Mục lục */}
        <MucLuc />

        {/* sản phẩm */}
        <SanPham />

        {/* Phần công nghệ */}
        <CongNghe />

        {/* Ý kiến tìm kiếm */}
        <YKienTimKiem />

        {/* Phần FAQs */}
        <PhanFAQs />
      </div>
    </div>
  );
}
