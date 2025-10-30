"use client";
import apiList from "@/services/apiList";
import apiCall, { TMethods } from "@/services/apiMethodList";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false); // State for password visibility
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    console.log("Email:", data.email);
    console.log("Password:", data.password);
    router.push("/dashboard");

    const res = await apiCall(TMethods.POST, apiList.login, data);
    console.log(res);

    if (!res.success) {
      toast.error("Wrong login credentials");
      return;
    }

    sessionStorage.setItem("token", res.data.token);
    toast.success("Signed in successfully");
    router.push("/dashboard");
  };

  return (
    <form
      className="space-y-6 items-center flex flex-col w-full"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="space-y-2 w-full">
        <label htmlFor="email" className="block text-lg font-medium ">
          Email or Username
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
      <div className="space-y-2 w-full">
        <label htmlFor="password" className="block text-lg font-medium ">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter yourpassword"
            {...register("password", { required: "Password is required" })}
            className="h-12 w-full rounded-md text-black bg-white border border-gray-300 px-3 py-2 pr-10 text-sm placeholder-placeholder focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Toggle password visibility"
          >
            {showPassword ? (
              <EyeOffIcon className="w-5 h-5" />
            ) : (
              <EyeIcon className="w-5 h-5" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm">
            {errors.password.message as string}
          </p>
        )}
      </div>
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="remember"
            className="h-4 w-4 rounded border-gray-300 text-white data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <label htmlFor="remember" className="text-sm text-secondary">
            Remember Password
          </label>
        </div>
        <Link
          href="/forgot-password"
          className="text-sm font-medium  hover:text-blue-500"
        >
          Forgot Password?
        </Link>
      </div>
      <button
        type="submit"
        className="h-10 w-full  px-[20px] py-[10px] rounded-md bg-bg-button-danger  text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        Sign In
      </button>
    </form>
  );
}
