"use client"
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from 'react-toastify';


const RegisterPage = () => {

    const { register, handleSubmit, formState: { errors }, } = useForm();
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (data) => {
        const { name, email, password, photoURL } = data;
        const { data: res, error } = await authClient.signUp.email({
            name: name,
            email: email,
            password: password,
            image: photoURL,
            callbackURL: "/"
        });


        if (error) {
            toast.error(`Registration failed: ${error.message}`);
        }
        if (res) {
            if (!res.emailVerified) {
                toast.info('Registration successful! Please check your email to verify your account.');

            } else {
                toast.success('Registration successful!');
            }

        }
    }


    return (
        <div className="max-w-285 mx-auto px-2 flex flex-col justify-center items-center">
            <div className="bg-[#F3F3F3] p-8 rounded-md shadow-md w-full max-w-md my-10">
                <h3 className="text-secondary text-3xl font-semibold text-center my-8">Register your account</h3>

                {/* divider */}
                <div className="border-t border-gray-300 my-6"></div>

                {/* login form */}
                <form onSubmit={handleSubmit(handleLogin)}>
                    {/* name field */}
                    <div className="mb-2">
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-xl font-semibold text-secondary">
                                Your Name
                            </legend>

                            <input
                                type="text"
                                autoComplete="name"
                                className="input outline-none w-full"
                                placeholder="Enter your name"
                                {...register("name", {
                                    required: "Name is required",
                                    minLength: {
                                        value: 2,
                                        message: "Name must be at least 2 characters long"
                                    }
                                })}
                            />
                        </fieldset>

                        {errors.name && (
                            <p role="alert" className="text-red-500 text-xs">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* photo url field */}
                    <div className="mb-2">
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-xl font-semibold text-secondary">
                                Photo URL
                            </legend>

                            <input
                                type="url"
                                className="input outline-none w-full"
                                placeholder="Enter your photo URL"
                                {...register("photoURL", {
                                    required: "Photo URL is required",
                                    pattern: {
                                        value: /^https?:\/\/.+/i,
                                        message: "Please enter a valid HTTP or HTTPS URL"
                                    }
                                })}
                            />
                        </fieldset>

                        {errors.photoURL && (
                            <p role="alert" className="text-red-500 text-xs">
                                {errors.photoURL.message}
                            </p>
                        )}
                    </div>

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
                                            value: 8,
                                            message: "Password must be at least 8 characters long"
                                        },
                                        maxLength: {
                                            value: 128,
                                            message: "Password cannot exceed 128 characters"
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

                    {/* terms and conditions */}
                    <fieldset className="fieldset mb-2">
                        <label className="label">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-md"
                                {...register("terms", {
                                    required: "You must accept the Terms & Conditions"
                                })}
                            />

                            Accept <span className="text-primary font-semibold">
                                Terms & Conditions
                            </span>
                        </label>

                        {errors.terms && (
                            <p role="alert" className="text-red-500 text-xs">
                                {errors.terms.message}
                            </p>
                        )}
                    </fieldset>

                    {/* submit button */}
                    <button type="submit" className="btn btn-primary w-full mt-6">
                        Register
                    </button>


                </form>
            </div>
        </div>
    );
};

export default RegisterPage;