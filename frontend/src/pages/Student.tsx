import { useState, useEffect } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";

const Student = () => {
  const [name, setName] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Auto-fill session_id from QR
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("session_id");
    if (id) setSessionId(id);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!sessionId) {
      setMessage("❌ Session ID required");
      return;
    }

    setLoading(true);
    setMessage("");

    // 📍 GEOLOCATION FEATURE (FRONTEND ONLY)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        console.log("📍 Location:", lat, lon);

        // For now just show success (backend later)
        setMessage("✅ Location captured successfully!");
        setLoading(false);
      },
      (error) => {
        console.error(error);
        setMessage("❌ Please allow location access");
        setLoading(false);
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <AnimatedBackground />

      <div className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2">
          Mark Attendance
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Enter your details to check in
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 rounded-xl border border-gray-300"
          />

          {/* Session ID */}
          <input
            type="text"
            placeholder="Session ID"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-300"
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold"
          >
            {loading ? "Getting Location..." : "Mark Attendance"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center mt-4 text-sm font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Student;