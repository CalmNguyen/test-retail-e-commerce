"use client";

import * as React from "react";
import { useState } from "react";
import FormInput from "./FormInput";
import { LoadingOverlay, LoadingSpinner } from "@/app/BaseComponents/LoadingSpinner";
import { LoginFormData } from "@/app/model/auth.model";

interface LoginFormProps {
    onLogin: (formData: LoginFormData) => Promise<void>;
}

const LoginForm: React.FC<LoginFormProps> = ({
    onLogin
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

            </form>
        </article>
    );
};

export default LoginForm;
