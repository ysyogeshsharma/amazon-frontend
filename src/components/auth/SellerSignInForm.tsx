"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import cookies from "js-cookie";
import axiosInstance from "@/lib/config/axiosInstance"; 

export default function SellerSignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.post<{
        data: {
          Sellerlogin: {
            token: string;
            seller: {
              id: string;
              name: string;
              email: string;
              contact: string;
              businessName: string;
              gstNumber: string;
              gstimage: string;
              panNumber: string;
              panname: string;
              panimage: string;
              addressproff: string;
              addressimage: string;
              companylogo: string;
            };
          };
        };
      }>("/graphql", {
        query: `
          mutation SellerLogin($email: String!, $password: String!) {
            Sellerlogin(email: $email, password: $password) {
              token
              seller {
                id
                name
                email
                contact
                businessName
                gstNumber
                gstimage
                panNumber
                panname
                panimage
                addressproff
                addressimage
                companylogo
              }
            }
          }
        `,
        variables: { email, password },
      });

      const result = response.data?.data?.Sellerlogin;

      if (result?.token) {
        cookies.set("token", result.token);
        cookies.set("seller", JSON.stringify(result.seller));
        router.push("/");
      } else {
        setError("Invalid credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full h-screen">
      <div className="flex flex-col justify-center flex-1 w-full max-w-2xl mx-auto">
        <div className="px-5 py-8 rounded bg-[#d9d9d996] border">
          <div className="mb-5 sm:mb-8 flex text-center flex-col">
            <h1 className="font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Seller Sign In
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="space-y-6">
              <div>
                <Label>
                  Email <span className="text-error-500">*</span>
                </Label>
                <Input
                  placeholder="info@gmail.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  
                />
              </div>
              <div>
                <Label>
                  Password <span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                    )}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox checked={isChecked} onChange={setIsChecked} />
                  <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                    Keep me logged in
                  </span>
                </div>
                <Link
                  href="/reset-password"
                  className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Forgot password?
                </Link>
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <div>
                <Button className="w-full" size="sm" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
              </div>
            </div>
          </form>

          <div className="mt-5 flex justify-between">
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Don&apos;t have an account?
              <Link
                href="/sellersignin"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400 underline ml-1"
              >
                Sign Up
              </Link>
            </p>
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Admin login
              <Link
                href="/adminlogin"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400 underline ml-1"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
