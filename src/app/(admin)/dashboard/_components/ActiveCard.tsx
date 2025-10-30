import Image from "next/image";
import React from "react";

const activeCardData = {
  "Active users": {
    value: "12,121",
    desc: "There are many passages of Lorem Ipsum available.",
    icon: "/icons/admin/activeUser.svg",
  },
  "Active trainer": {
    value: "12,121",
    desc: "There are many passages of Lorem Ipsum available.",
    icon: "/icons/admin/activeTrainer.svg",
  },
};

export default function ActiveCard() {
  return (
    <main className="flex gap-8">
      {Object.entries(activeCardData).map(([key, data], ind) => (
        <section
          key={ind}
          className=" grow rounded-xl border-[1px] border-[#E5E7EB] bg-white p-8 space-y-6"
        >
          <section className="flex justify-between">
            <Image src={data.icon} alt={key} height={40} width={40} />
            <h1 className="text-lg font-normal text-[#4B5563]">{key}</h1>
            <h1 className="text-lg font-normal text-[#4B5563]">{data.desc}</h1>
          </section>
          <h1 className="text-4xl font-bold  text-black">{data.value}</h1>
        </section>
      ))}
    </main>
  );
}
