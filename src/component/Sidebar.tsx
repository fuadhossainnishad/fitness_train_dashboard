import Image from "next/image";
import React from "react";

const navs = [
  {
    name: "Dashboard",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Account details",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },

  {
    name: "Earnings",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },

  {
    name: "Manage Product",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Manage Training",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Manage Category",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Subscription",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Privacy Policy",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
  {
    name: "Logout",
    icon: "/icons/dashboard.svg",
    path: "/dashboard",
  },
];
export default function Sidebar() {
  return (
    <main className="items-center text-base font-medium ">
      {navs.map((nav, ind) => (
        <section
          key={ind}
          className="hover:bg-bg-nav/15 px-6 py-4 gap-3 rounded-md flex"
        >
          <Image
            src={nav.icon}
            alt={nav.name.toLowerCase()}
            height={20}
            width={20}
          />
          <h1 className="">{nav.name}</h1>
        </section>
      ))}
    </main>
  );
}
