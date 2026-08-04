import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, StopCircle } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";

const Dashboard = () => {
  const [sessionId, setSessionId] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);

  // Generate QR
  const handleGenerateQR = async () => {
    try {
      const response = await fetch("http://localhost:8000/generate-qr");
      const data = await response.json();
      setSessionId(data.session_id);
      setShowQR(true);
    } catch (error) {
      alert("QR generation failed");
    }
  };

  // Start Camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      const video = document.getElementById("video") as HTMLVideoElement;
      if (video) {
        video.srcObject = stream;
      }

      setVideoStream(stream);
    } catch (error) {
      alert("Camera access denied ❌");
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (videoStream) {
      videoStream.getTracks().forEach((track) => track.stop());
      setVideoStream(null);

      const video = document.getElementById("video") as HTMLVideoElement;
      if (video) video.srcObject = null;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <AnimatedBackground />
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl font-bold">
            Professor <span className="text-blue-600">Dashboard</span>
          </h1>
          <p className="text-gray-500 mt-2">
            Smart Attendance System with Multi-layer Security
          </p>
        </motion.div>

        {/* BUTTONS */}
        <div className="flex gap-3 mb-10">
          <button
            onClick={handleGenerateQR}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white flex items-center gap-2"
          >
            <QrCode size={16} /> Generate QR
          </button>

          <button className="px-6 py-3 rounded-xl bg-gray-200 flex items-center gap-2">
            <StopCircle size={16} /> End Session
          </button>
        </div>

        {/* QR CODE */}
        {showQR && sessionId && (
          <div className="text-center mb-12">
            <h2 className="text-xl font-bold mb-4">Scan QR to Mark Attendance</h2>

            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?data=http://192.168.1.2:8080/student?session_id=${sessionId}&size=240x240`}
              className="mx-auto border rounded-xl"
            />

            <p className="mt-3 text-sm bg-gray-100 px-3 py-1 inline-block rounded">
              Session: {sessionId}
            </p>
          </div>
        )}

        {/* GEOLOCATION UI */}
        <div className="text-center mb-12">
          <h2 className="text-xl font-bold mb-4">Geolocation Verification</h2>

          <div className="bg-white shadow-md rounded-2xl p-6 inline-block">
            <p className="text-green-600 font-semibold mb-2">
              📍 Location Verification Enabled
            </p>
            <p className="text-sm text-gray-600">Latitude: 17.3850</p>
            <p className="text-sm text-gray-600">Longitude: 78.4867</p>
            <p className="text-xs text-gray-500 mt-2">
              Only students inside campus can mark attendance
            </p>
          </div>
        </div>

        {/* FACE RECOGNITION (LIVE CAMERA) */}
        <div className="text-center mb-12">
          <h2 className="text-xl font-bold mb-4">Facial Recognition</h2>

          <div className="bg-white shadow-md rounded-2xl p-6 inline-block w-80">

            {/* VIDEO */}
            <video
              id="video"
              autoPlay
              playsInline
              className="w-full h-48 bg-black rounded-xl mb-4"
            />

            <p className="text-blue-600 font-semibold mb-2">
              👤 Face Verification Enabled
            </p>

            <p className="text-sm text-gray-600">
              Live webcam used to verify student identity
            </p>

            {/* BUTTONS */}
            <div className="flex gap-2 justify-center mt-4">
              <button
                onClick={startCamera}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
              >
                Open Camera
              </button>

              <button
                onClick={stopCamera}
                className="px-4 py-2 bg-gray-300 rounded-lg text-sm"
              >
                Stop
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Prevents proxy attendance using AI facial recognition
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;