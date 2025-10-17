"use client";

import * as React from "react";
import { useState } from "react";
import FormInput from "./FormInput";
import { LoadingOverlay, LoadingSpinner } from "@/app/BaseComponents/LoadingSpinner";
import { LoginFormData } from "@/app/model/auth.model";

interface LoginFormProps {
    onLogin: (formData: LoginFormData) => Promise<void>;
    onGoogleLogin: () => Promise<void>;
    onShowRegister: () => void;
    isLoading: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({
    onLogin,
    onGoogleLogin,
    onShowRegister,
    isLoading,
}) => {
    const [formData, setFormData] = useState<LoginFormData>({
        username: "",
        password: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onLogin(formData);
    };

    return (
        <article className="p-8 w-full rounded-xl border border-solid backdrop-blur-lg bg-white bg-opacity-10 border-white border-opacity-10 max-w-[400px]">
            <h1 className="mb-6 text-2xl text-center font-[510] text-stone-950">
                Sign in to continue
            </h1>

            {/* {isLoading ? (
                <>
                    <LoadingSpinner
                        size={20}
                        color={"rgb(138, 143, 152)"}
                    />
                    <span className="ml-2">Generating...</span>
                </>
            ) : (
                ""
            )} */}
            {isLoading ? (
                <div className="flex justify-center items-center mt-4">
                    <LoadingOverlay isLoading={isLoading} />
                    <span className="ml-2">Generating...</span>
                </div>
            ) : (
                ""
            )}

            <form onSubmit={handleSubmit}>
                <FormInput
                    label="Username"
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="mb-4 text-stone-950"
                    required={true}
                />

                <FormInput
                    label="Password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="mb-6 text-stone-950"
                    required={true}
                />

                <button
                    type="submit"
                    className="p-2 mb-4 w-full text-base rounded-md cursor-pointer bg-neutral-200 border-[none] font-[510] border border-stone-300 text-zinc-950 hover:bg-stone-500"
                >
                    Sign in
                </button>

                <button
                    type="button"
                    className="flex gap-2 justify-center items-center p-2 mb-4 w-full text-base rounded-md border border-solid cursor-pointer bg-neutral-800 border-zinc-700 font-[510] text-stone-50 hover:bg-stone-500"
                    onClick={onGoogleLogin}
                >
                    <img
                        src="https://images.pexels.com/photos/1482061/pexels-photo-1482061.jpeg"
                        alt="Google logo"
                        className="object-cover overflow-hidden w-5 h-5 aspect-square"
                    />
                    <span>Continue with Google</span>
                </button>

                <button
                    type="button"
                    className="p-2 w-full text-sm bg-transparent cursor-pointer border-[none] text-neutral-400"
                    onClick={onShowRegister}
                >
                    Don't have an account? <span className="">Sign up</span>
                </button>
            </form>
        </article>
    );
};

export default LoginForm;
