"use client";
import apiList from "@/services/apiList";
import apiCall, { TMethods } from "@/services/apiMethodList";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    console.log("Email:", data.email);
    router.push("/verify-otp");
    sessionStorage.setItem("email", data.email);
    const res = await apiCall(TMethods.POST, apiList.forgotPassword, data);
    console.log(res);

    if (!res.success) {
      toast.error("Otp sent failed");
      setSent(false);
      return;
    }

    sessionStorage.setItem("token", res.data.token);
    toast.success("Otp sent to your email");
    router.push("/verify-otp");
  };

  return (
    <form
      className="space-y-6 w-full flex flex-col items-center"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="space-y-2 w-full">
        <label
          htmlFor="email"
          className="block text-sm font-medium "
        >
          Email address
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email or user name"
          {...register("email", { required: "Email is required" })}
          className="h-12 w-full rounded-md text-black bg-white border border-gray-300 px-3 py-2 text-sm placeholder-placeholder focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">
            {errors.email.message as string}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="h-10 w-full bg-bg-button-danger px-[20px] py-[10px] rounded-md  text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        onClick={() => setSent(true)}
      >
        {sent ? "Otp Sending..." : "Send Otp"}
      </button>
    </form>
  );
}
