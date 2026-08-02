"use client";

import { HTTP_BACKEND } from "@/config";
import axios from "axios";
import { Pencil, Plus, LogOut, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const [roomName, setRoomName] = useState("");
  const [joinSlug, setJoinSlug] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
  }, []);

  async function createRoom() {
    if (!roomName.trim()) return;
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${HTTP_BACKEND}/room`, {
        name: roomName
      }, {
        headers: {
          authorization: token
        }
      });
      if (res.data.roomId) {
        router.push(`/canvas/${res.data.roomId}`);
      } else {
        setError(res.data.message || "Failed to create room");
      }
    } catch (e: any) {
      setError(e.response?.data?.message || "Failed to create room");
    } finally {
      setLoading(false);
    }
  }

  async function joinRoom() {
    if (!joinSlug.trim()) return;
    setError("");
    try {
      const res = await axios.get(`${HTTP_BACKEND}/room/${joinSlug}`);
      if (res.data.room) {
        router.push(`/canvas/${res.data.room.id}`);
      } else {
        setError("Room not found");
      }
    } catch {
      setError("Room not found");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Pencil className="h-6 w-6 text-blue-400" />
            <span className="text-xl font-bold">Excelidraw</span>
          </div>
          <div className="flex gap-3">
            {token ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:text-white border border-gray-700 rounded-lg hover:border-gray-500 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            ) : (
              <>
                <a href="/signin" className="px-4 py-2 text-gray-300 hover:text-white border border-gray-700 rounded-lg hover:border-gray-500 transition-colors">
                  Sign In
                </a>
                <a href="/signup" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                  Sign Up
                </a>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Collaborative Whiteboarding
          <span className="text-blue-400 block mt-2">Made Simple</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
          Create, collaborate, and share diagrams and sketches with our real-time drawing tool.
        </p>

        {token ? (
          <div className="max-w-lg mx-auto space-y-6">
            {error && (
              <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* Create Room */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-400" />
                Create a New Room
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Room name..."
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && createRoom()}
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={createRoom}
                  disabled={loading || !roomName.trim()}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </div>
            </div>

            {/* Join Room */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ArrowRight className="h-5 w-5 text-green-400" />
                Join Existing Room
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Room name or slug..."
                  value={joinSlug}
                  onChange={(e) => setJoinSlug(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && joinRoom()}
                  className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={joinRoom}
                  disabled={!joinSlug.trim()}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Join
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-4">
            <a href="/signin" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-lg transition-colors flex items-center gap-2">
              Sign In to Start
              <Pencil className="h-5 w-5" />
            </a>
            <a href="/signup" className="px-8 py-3 border border-gray-600 hover:border-gray-400 text-white rounded-lg font-medium text-lg transition-colors">
              Sign Up
            </a>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Real-time Collaboration</h3>
            <p className="text-gray-400">Work together with your team in real-time. Share drawings instantly.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Multiplayer Editing</h3>
            <p className="text-gray-400">Multiple users can edit the same canvas simultaneously.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Shapes & Drawing</h3>
            <p className="text-gray-400">Draw rectangles, circles, and freehand with intuitive tools.</p>
          </div>
        </div>
      </div>
    </div>
  );
}