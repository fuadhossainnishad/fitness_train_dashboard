import React from "react";
import Image from "next/image";
import ForgotPasswordForm from "./_components/forgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex w-full min-h-screen bg-bg-auth gap-[15%]">
      <section className="relative min-h-screen w-1/3 flex justify-center">
        <Image
          src="/images/forgotPassword.png"
          alt="logo"
          layout="fill"
          objectFit="cover"
          className="h-full "
        />
        <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-4xl font-bold">
          NEO NOVA
        </h1>
      </section>
      <section className="self-center flex flex-col items-center w-1/3 space-y-6 text-white">
        <h1 className=" font-semibold text-4xl ">Login</h1>
        <ForgotPasswordForm />
      </section>
    </main>
  );
}
