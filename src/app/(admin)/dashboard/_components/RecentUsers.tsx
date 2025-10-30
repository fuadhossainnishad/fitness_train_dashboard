"use client";
import apiList from "@/services/apiList";
import apiCall, { TMethods } from "@/services/apiMethodList";
import Image from "next/image";
import React, { useState } from "react";
import { toast } from "sonner";

export enum TPlan {
  PREMIUM = "premium",
  FREE = "free",
}

export interface IRecentSignup {
  SL: string;
  Name: {
    photo: string;
    name: string;
  };
  Email: string;
  Status: "Active" | "Inactive";
  Date: string;
}

export interface Action {
  view: React.ReactNode;
  block: React.ReactNode;
}

const recentSignups: IRecentSignup[] = [
  {
    SL: "1",
    Name: { photo: "/icons/profile.svg", name: "John Doe" },
    Email: "john@example.com",
    Status: "Active", // Add status here
    Date: "Jan 15, 2025", // Ensure Date is a string as per interface
  },
  {
    SL: "2",
    Name: { photo: "/icons/profile.svg", name: "Jane Smith" },
    Email: "jane@example.com",
    Status: "Inactive",
    Date: "Sep 02, 2023",
  },
  {
    SL: "3",
    Name: { photo: "/icons/profile.svg", name: "Alice Johnson" },
    Email: "alice@example.com",
    Status: "Active",
    Date: "Sep 03, 2023",
  },
  {
    SL: "4",
    Name: { photo: "/icons/profile.svg", name: "Bob Dylan" },
    Email: "bob@example.com",
    Status: "Inactive",
    Date: "Sep 05, 2023",
  },
  {
    SL: "5",
    Name: { photo: "/icons/profile.svg", name: "Charlie Brown" },
    Email: "charlie@example.com",
    Status: "Active",
    Date: "Sep 06, 2023",
  },
];

export default function RecentUsers() {
  const [view, setView] = useState(false);
  const [block, setBlock] = useState(false);

  const handleBlock = async () => {
    const res = await apiCall(TMethods.POST, apiList.user, { delete: !block });
    if (!res.success) {
      toast.error(
        `Request failed to ${block === true ? "unblock" : "block"} this user`
      );
    }
    setBlock(!block);
    toast.success(
      `User ${block === true ? "unblocked" : "blocked"} successfully`
    );
  };

  return (
    <main className="border-[1px] border-[#E5E7EB] rounded-xl ">
      <h2 className="text-lg font-semibold leading-7 bg-white p-5 rounded-xl w-full">
        Recent Users
      </h2>
      <table className="table-fixed text-start text-sm border-[#E5E7EB] w-full">
        <thead className="text-start ">
          <tr className="bg-bg-list-header/40 text-list-header w-full">
            {Object.entries(recentSignups[0]).map(([key], ind) => (
              <th className="px-5 py-3 text-left" key={ind}>
                {key}
              </th>
            ))}
            <th className="px-5 py-3 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {recentSignups.map((signup) => (
            <tr
              key={signup.SL}
              className="hover:bg-[#F3F4F6] border-b bg-white w-full border-b-[#E5E7EB] items-center"
            >
              <td className="px-5 py-3 items-center">{signup.SL}</td>
              <td className="flex  gap-2 items-center px-5 py-3">
                <div className="flex gap-2 items-center">
                  <Image
                    src={signup.Name.photo}
                    alt={signup.Name.name}
                    width={20}
                    height={20}
                  />
                  <h1 className="text-[#111827] font-semibold text-sm leading-5 items-center">
                    {signup.Name.name}
                  </h1>
                </div>
              </td>
              <td className="px-5 py-3 items-center">{signup.Email}</td>
              <td className="px-5 py-3 items-center">{signup.Date}</td>
              <td className="px-5 py-3 items-center">{signup.Status}</td>
              {/* Use Date instead of hardcoded date */}
              <td className="px-5 py-3 flex items-center gap-4">
                <Image
                  src="/icons/action/view.svg"
                  alt="view"
                  width={26}
                  height={26}
                  className="cursor-pointer"
                  onClick={() => {
                    setView(!view);
                  }}
                />
                <Image
                  src={`/icons/action/${block ? "view" : "block"}.svg`}
                  alt="block"
                  width={26}
                  height={26}
                  className="cursor-pointer"
                  onClick={handleBlock}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
