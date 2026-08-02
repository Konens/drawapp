"use client";

import { HTTP_BACKEND } from "@/config";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AuthPage({isSignin}: {
    isSignin: boolean
}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit() {
        setError("");
        setLoading(true);
        try {
            if (isSignin) {
                const res = await axios.post(`${HTTP_BACKEND}/signin`, {
                    username: email,
                    password
                });
                if (res.data.token) {
                    localStorage.setItem("token", res.data.token);
                    router.push("/");
                } else {
                    setError(res.data.message || "Sign in failed");
                }
            } else {
                const res = await axios.post(`${HTTP_BACKEND}/signup`, {
                    username: email,
                    password,
                    name
                });
                if (res.data.userId) {
                    // Auto sign in after signup
                    const signinRes = await axios.post(`${HTTP_BACKEND}/signin`, {
                        username: email,
                        password
                    });
                    if (signinRes.data.token) {
                        localStorage.setItem("token", signinRes.data.token);
                        router.push("/");
                    }
                } else {
                    setError(res.data.message || "Sign up failed");
                }
            }
        } catch (e: any) {
            setError(e.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return <div className="w-screen h-screen flex justify-center items-center bg-gray-950">
        <div className="p-8 m-2 bg-gray-900 rounded-xl border border-gray-700 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
                {isSignin ? "Sign In" : "Sign Up"}
            </h2>

            {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                    {error}
                </div>
            )}

            {!isSignin && (
                <div className="mb-4">
                    <label className="block text-gray-300 text-sm mb-2">Name</label>
                    <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>
            )}

            <div className="mb-4">
                <label className="block text-gray-300 text-sm mb-2">Email</label>
                <input
                    type="text"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
            </div>

            <div className="mb-6">
                <label className="block text-gray-300 text-sm mb-2">Password</label>
                <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
            </div>

            <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleSubmit}
                disabled={loading}
            >
                {loading ? "Please wait..." : (isSignin ? "Sign In" : "Sign Up")}
            </button>

            <p className="text-gray-400 text-sm text-center mt-4">
                {isSignin ? "Don't have an account? " : "Already have an account? "}
                <a href={isSignin ? "/signup" : "/signin"} className="text-blue-400 hover:text-blue-300">
                    {isSignin ? "Sign Up" : "Sign In"}
                </a>
            </p>
        </div>
    </div>
}