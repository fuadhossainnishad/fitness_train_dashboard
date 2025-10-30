import Headbar from "@/component/Headbar";
import Sidebar from "@/component/Sidebar";
import Image from "next/image";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="h-screen flex flex-col">
      <section className="w-full grow">
        <section className="fixed h-full w-[15%] flex flex-col bg-bg-sidebar px-10 text-white">
          <h1 className="h-1/3 font-semibold text-3xl flex items-center justify-center">
            NEO NOVA
          </h1>
          <Sidebar />
        </section>
        <section className="ml-[15%] flex flex-col space-y-6 bg-bg-dashboard/20 grow">
          <Headbar />
          <div className="flex gap-3 px-[2%] w-full">
            <Image
              src="/icons/admin/square.svg"
              alt="menu"
              width={20}
              height={20}
            />
            <Image
              src="/icons/admin/square.svg"
              alt="menu"
              width={20}
              height={20}
            />
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
          </div>
          <section className="px-[2%] flex-1">{children}</section>
        </section>
      </section>
    </main>
  );
}
