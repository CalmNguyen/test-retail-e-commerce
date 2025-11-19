"use client";

import * as React from "react";
import { useState } from "react";
import FormInput from "./FormInput";
import { RegisterFormData } from "@/app/model/auth.model";

interface RegisterFormProps {
    onRegister: (formData: RegisterFormData) => Promise<void>;
    onCancel: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
    onRegister,
    onCancel,
}) => {
    const [formData, setFormData] = useState<RegisterFormData>({
        email: "",
        phone: "",
        firstName: "",
        lastName: "",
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
        await onRegister(formData);
    };

    return (
        <div
            className="flex fixed inset-0 justify-center items-center bg-stone-300 bg-opacity-80 z-[1000] text-black"
            role="dialog"
            aria-modal="true"
        >
            <article className="p-8 w-full rounded-xl border border-solid bg-white border-white border-opacity-10 max-w-[500px]">
                <h2 className="mb-6 text-2xl font-[510] text-stone-950">
                    Create your account
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 mb-4 grid-cols-[1fr_1fr]">
                        <FormInput
                            label="First name"
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required={true}
                        />

                        <FormInput
                            label="Last name"
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required={true}
                        />
                    </div>

                    <FormInput
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mb-4"
                        required={true}
                    />

                    <FormInput
                        label="Phone number"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="mb-4"
                        required={true}
                    />

                    <FormInput
                        label="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="mb-6"
                        required={true}
                    />

                    <div className="flex gap-4">
                        <button
                            type="button"
                            className="px-6 py-2 text-base bg-transparent rounded-md border border-solid cursor-pointer border-stone-400 font-[510] text-neutral-400 hover:bg-stone-300"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="flex-1 p-2 text-base rounded-md cursor-pointer bg-neutral-200 border border-stone-400 font-[510] text-zinc-950 hover:bg-stone-300"
                        >
                            Create account
                        </button>
                    </div>
                </form>
            </article>
        </div>
    );
};

export default RegisterForm;
