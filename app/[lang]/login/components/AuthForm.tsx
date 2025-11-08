"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { BASE_URL } from "@/app/lib/api";
import { authService } from "@/app/[lang]/service/authService";
import { toast, ToastContainer } from "react-toastify";
import Cookies from "js-cookie";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import { useRouter } from 'next/navigation';
import { LoginFormData, RegisterFormData } from "@/app/model/auth.model";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { setUser } from "@/store/userSlice";
import { LoadingOverlay } from "@/app/BaseComponents/LoadingSpinner";

const AuthForm: React.FC = () => {
    // const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const hostUrl = BASE_URL
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [isLoading, setisLoading] = useState(false);

    const toggleRegisterModal = () => {
        setShowRegisterModal(!showRegisterModal);
    };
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

            const response = await authService.login(formData);
            await proccessCheckLogin(response);
        } catch (error: any) {
            console.error("Login error:", error?.response?.data?.message || error.message);
            toast.error("Login error!");
        } finally {
            setisLoading(false);
        }
    };

    const handleRegister = async (formData: RegisterFormData) => {
        try {
            setisLoading(true);
            // 1. Gọi API login
            const response = await secureAxiosRequestClient(`${hostUrl}/api/auth/register`, {
                method: "POST",
                data: {
                    Email: formData.email,
                    Phone: formData.phone,
                    FirstName: formData.firstName,
                    LastName: formData.lastName,
                    Password: formData.password,
                },
            });
            if (response.data.ID >= 0) {
                toast.success("Register successful! Please login.");
                window.location.href = "/login";
            } else {
                toast.error(response.data.Message);
            }

        } catch (error: any) {
            console.error("Login error:", error?.response?.data?.message || error.message);
            alert("Register error: " + (error?.response?.data?.message || "System error"));
        }
        finally {
            setisLoading(false);
        }
    };

    const [googleLoaded, setGoogleLoaded] = useState(false);

    useEffect(() => {
        // Load script Google
        const script = document.createElement("script");
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.defer = true;

        script.onload = () => {
            setGoogleLoaded(true);
            // Initialize Google Sign-In ngay khi script load xong
            window.google.accounts.id.initialize({
                client_id: "1007420853556-16ho9tip1vt512j0onhvg5dsvvr6f82p.apps.googleusercontent.com",
                callback: async (response: { credential: any; }) => {
                    try {
                        setisLoading(true);
                        const res = await secureAxiosRequestClient(`${hostUrl}/auth/SignInGoogle`,
                            {
                                method: "POST",
                                data: { token: response.credential }
                            }
                        );
                        await proccessCheckLogin(res);
                    } catch (err) {
                        console.error("System error:", err);
                    }
                    finally { setisLoading(false); }
                },
            });

            // Tùy chọn: render nút Google trên div với id "googleButton"
            window.google.accounts.id.renderButton(
                document.getElementById("googleButton"),
                { theme: "outline", size: "large" }
            );
        };

        document.body.appendChild(script);

        // Cleanup khi component unmount
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    // Nếu bạn muốn dùng popup thay vì nút, gọi prompt khi click
    const handleGoogleLogin = async (): Promise<void> => {
        if (!googleLoaded || !window.google) {
            console.error("Google API chưa sẵn sàng");
            return;
        }
        window.google.accounts.id.prompt();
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
                onGoogleLogin={handleGoogleLogin}
                onShowRegister={toggleRegisterModal}
                isLoading={isLoading}
            />

            {showRegisterModal && (
                <RegisterForm
                    onRegister={handleRegister}
                    onCancel={toggleRegisterModal}
                />
            )}
        </section>
    );
};

export default AuthForm;
