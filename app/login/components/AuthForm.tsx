"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import LoginForm from "./LoginForm";
import { toast, ToastContainer } from "react-toastify";
import Cookies from "js-cookie";
import { useRouter } from 'next/navigation';
import { LoginFormData, RegisterFormData } from "@/app/model/auth.model";
import { LoadingOverlay } from "@/app/BaseComponents/LoadingSpinner";

const AuthForm: React.FC = () => {
    // const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [isLoading, setisLoading] = useState(false);

    const proccessCheckLogin = async (response: any) => {
        if (response.data.ID >= 1) {
            const token = response.data.SessionKey;
            const refreshToken = response.data.RefreshKey;
            const userInfo = response.data.UserInfo;

            // 1️⃣ Lưu vào localStorage
            localStorage.setItem("token", token);
            localStorage.setItem("refreshToken", refreshToken);
            localStorage.setItem("userInfo", JSON.stringify(userInfo));
            localStorage.setItem("userId", userInfo?.UserId);

            // 2️⃣ Lưu vào cookie (1 ngày)
            Cookies.set("token", token, { expires: 1, secure: true, sameSite: "strict" });
            Cookies.set("userId", userInfo?.UserId, { expires: 1, secure: true, sameSite: "strict" });
            Cookies.set("refreshToken", refreshToken, { expires: 1, secure: true, sameSite: "strict" });
            Cookies.set("userInfo", JSON.stringify(userInfo), { expires: 1, secure: true, sameSite: "strict" });
            window.dispatchEvent(new Event("storage"));
            window.dispatchEvent(new CustomEvent("auth:changed", { detail: { user: userInfo } }));
            try {
                const bc = new BroadcastChannel("auth");
                bc.postMessage({ type: "login", user: userInfo });
                bc.close();
            } catch { }
            toast.success(response.data.Message);

            const prevUrl = document.referrer;
            if (prevUrl?.includes("/login")) router.push("/");
            else router.back();

            // if (window.history.length > 1) router.back();
            // else router.push("/");
        } else {
            toast.error(response.data.Message);
        }
    }
    const handleLogin = async (formData: LoginFormData) => {
        try {
            setisLoading(true);
            router.push("/admin/product");
            // const response = await authService.login(formData);
            // await proccessCheckLogin(response);
        } catch (error: any) {
            console.error("Login error:", error?.response?.data?.message || error.message);
            toast.error("Login error!");
        } finally {
            setisLoading(false);
        }
    };
    return (
        <section className="flex justify-center items-center min-h-screen bg-stone-300">

            {isLoading ? (
                <div className="flex justify-center items-center mt-4">
                    <LoadingOverlay isLoading={isLoading} />
                    <span className="ml-2">Generating...</span>
                </div>
            ) : (
                ""
            )}
            <LoginForm
                onLogin={handleLogin}
            />
        </section>
    );
};

export default AuthForm;
