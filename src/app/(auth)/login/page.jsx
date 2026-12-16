"use client"
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from 'react-toastify';


const LoginForm = () => {

    const { register, handleSubmit, formState: { errors }, } = useForm();
    const [showPassword, setShowPassword] = useState(false);
    const { data: session, isPending } = authClient.useSession();
    const router = useRouter();

    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/";

    const handleLogin = async (data) => {

        if (session) {
            toast.info("You are already logged in!");
            router.replace("/");
            return;
        }



        try {
            const { data: res, error } = await authClient.signIn.email({
                email: data.email,
                password: data.password,
                rememberMe: true,
                callbackURL: callbackUrl,
            });

            if (error) {
                toast.error(`Login failed: ${error.message}`);
            }
            if (res) {
                if (!res.emailVerified) {
                    toast.info('Login successful! Please verify your email.');
                    router.push(callbackUrl);

                } else {
                    toast.success('Login successful!');
                    router.push(callbackUrl);
                }

            }
        } catch (error) {
            toast.error(`Login failed: ${error.message}`);
            return;
        }
    }

    return (
        <div className="max-w-285 mx-auto px-2 flex flex-col justify-center items-center">
            <div className="bg-[#F3F3F3] p-8 rounded-md shadow-md w-full max-w-md my-10">
                <h3 className="text-secondary text-3xl font-semibold text-center my-8">Login your account</h3>

                {/* divider */}
                <div className="border-t border-gray-300 my-6"></div>

                {/* login form */}
                <form onSubmit={handleSubmit(handleLogin)}>
                    {/* email field */}
                    <div className="mb-2">
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-xl font-semibold text-secondary">Email address</legend>
                            <input
                                type="email"
                                autoComplete="email"
                                className="input outline-none w-full"
                                placeholder="Enter your email address"
                                aria-invalid={errors.email ? "true" : "false"}
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Please enter a valid email address"
                                    }
                                })}
                            />
                        </fieldset>
                        {errors.email && <p role="alert" className="text-red-500 text-xs">
                            {errors.email.message}
                        </p>}
                    </div>

                    {/* password field */}
                    <div className="mb-2">
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-xl font-semibold text-secondary">Password</legend>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    className="input outline-none w-full pr-12"
                                    placeholder="Enter your password"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 6,
                                            message: "Password must be at least 6 characters long"
                                        }
                                    })}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-secondary"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                        </fieldset>
                        {errors.password && <p role="alert" className="text-red-500 text-xs">
                            {errors.password.message}
                        </p>}
                    </div>

                    {/* submit button */}
                    <button type="submit" className="btn btn-primary w-full mt-6">
                        Login
                    </button>

                    {/* register link */}
                    <p className="text-center mt-4 font-semibold text-primary">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="bg-[linear-gradient(90deg,#FF8C47_0%,#F75B5F_100.02%)] bg-clip-text text-transparent">
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );

};

export default function LoginPage() {

    return (
        <Suspense fallback={<div>Loading login...</div>}>
            <LoginForm />
        </Suspense>
    );

};
