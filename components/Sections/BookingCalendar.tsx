"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerItem, staggerContainer } from "@/lib/utils/animations";
import Button from "../UI/Button";

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [useCustomTime, setUseCustomTime] = useState(false);
  const [customTime, setCustomTime] = useState("");
  const [bookingData, setBookingData] = useState({ name: "", email: "", purpose: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const purposes = [
    { id: "consultation", label: "💼 General Consultation", emoji: "💼" },
    { id: "website", label: "🌐 Website Design & Development", emoji: "🌐" },
    { id: "app", label: "📱 Mobile App Development", emoji: "📱" },
    { id: "animation", label: "✨ Animation & Motion Design", emoji: "✨" },
    { id: "branding", label: "🎨 Branding & Design", emoji: "🎨" },
    { id: "other", label: "💬 Other / Custom Project", emoji: "💬" },
  ];

  // Generate available dates (next 30 days, including weekends)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const availableDates = generateAvailableDates();
  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalTime = useCustomTime ? customTime : selectedTime;
    if (!selectedDate || !finalTime || !bookingData.purpose || !bookingData.name || !bookingData.email) {
      setError("Please fill in all required fields (name, email, date, time, and purpose)");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const purposeLabel = purposes.find(p => p.id === bookingData.purpose)?.label || bookingData.purpose;
      
      const bookingDetails = {
        name: bookingData.name,
        email: bookingData.email,
        message: `Appointment Booking Request\n\nPurpose: ${purposeLabel}\nDate: ${selectedDate.toLocaleDateString()}\nTime: ${finalTime}`,
      };

      // Send booking email
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingDetails),
      });

      const data = await response.json();

      if (!response.ok) {
        // Get more specific error message from API
        const errorMsg = data.error || "Failed to complete booking. Please try again.";
        throw new Error(errorMsg);
      }

      setSubmitted(true);
      setBookingData({ name: "", email: "", purpose: "" });
      setSelectedDate(null);
      setSelectedTime("");
      setCustomTime("");
      setUseCustomTime(false);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      // Show user-friendly error message
      const errorMessage = err?.message || "Failed to complete booking. Please try again later or contact us directly at hr@mitgub.com";
      setError(errorMessage);
      console.error("Booking error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      className="p-8 border border-blue-500/30 rounded-lg bg-blue-500/10 backdrop-blur-sm"
    >
      <motion.h3 variants={staggerItem} className="animated-heading text-2xl font-bold mb-8">
        📅 Book Your Consultation
      </motion.h3>

      <form onSubmit={handleBooking} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div variants={staggerItem}>
            <label className="block text-white font-semibold mb-2">Name</label>
            <input
              type="text"
              value={bookingData.name}
              onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500"
              placeholder="Your name"
              required
            />
          </motion.div>

          <motion.div variants={staggerItem}>
            <label className="block text-white font-semibold mb-2">Email</label>
            <input
              type="email"
              value={bookingData.email}
              onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500"
              placeholder="your@email.com"
              required
            />
          </motion.div>
        </div>

        {/* Purpose Selection */}
        <motion.div variants={staggerItem}>
          <label className="block text-white font-semibold mb-4">What is the purpose of your appointment?</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {purposes.map((purpose) => (
              <button
                key={purpose.id}
                type="button"
                onClick={() => setBookingData({ ...bookingData, purpose: purpose.id })}
                className={`p-4 rounded-lg text-left transition-all font-semibold ${
                  bookingData.purpose === purpose.id
                    ? "bg-blue-600 text-white border-2 border-blue-400 shadow-lg shadow-blue-500/50"
                    : "bg-white/10 text-zinc-300 hover:bg-white/20 border border-white/10 hover:border-blue-400/30"
                }`}
              >
                <span className="text-xl mr-2">{purpose.emoji}</span>
                {purpose.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Calendar */}
        <motion.div variants={staggerItem}>
          <label className="block text-white font-semibold mb-3">📅 Select Date</label>
          <div className="grid grid-cols-7 gap-2">
            {availableDates.slice(0, 35).map((date) => (
              <button
                key={date.toISOString()}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`p-2 rounded-lg text-sm font-semibold transition-all cursor-pointer hover:scale-105 ${
                  selectedDate?.toDateString() === date.toDateString()
                    ? "bg-blue-600 text-white border-2 border-blue-400 shadow-lg shadow-blue-500/50"
                    : "bg-white/10 text-zinc-300 hover:bg-white/20 border border-white/10 hover:border-blue-400"
                }`}
              >
                {date.getDate()}
              </button>
            ))}
          </div>
          {selectedDate && (
            <p className="text-zinc-400 text-sm mt-2">
              ✓ Selected: <span className="text-blue-400 font-semibold">{selectedDate.toLocaleDateString()}</span>
            </p>
          )}
        </motion.div>

        {/* Time Slots - Always Visible */}
        <motion.div variants={staggerItem}>
          <label className="block text-white font-semibold mb-3">⏰ Select Time</label>
          
          {!selectedDate && (
            <p className="text-zinc-400 text-sm mb-3 p-3 bg-white/5 rounded-lg border border-white/10">
              💡 Please select a date first to pick a time
            </p>
          )}
          
          {selectedDate && (
            <div>
              {/* Preset Time Slots */}
              <div className="mb-4">
                <p className="text-zinc-400 text-sm mb-2">Suggested times:</p>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => {
                        setSelectedTime(time);
                        setUseCustomTime(false);
                      }}
                      className={`p-2 rounded-lg text-sm font-semibold transition-all cursor-pointer hover:scale-105 ${
                        !useCustomTime && selectedTime === time
                          ? "bg-blue-600 text-white border-2 border-blue-400 shadow-lg shadow-blue-500/50"
                          : "bg-white/10 text-zinc-300 hover:bg-white/20 border border-white/10 hover:border-blue-400"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Time Input */}
              <div className="pt-4 border-t border-white/10">
                <label className="flex items-center gap-2 text-white font-semibold mb-3 cursor-pointer hover:text-blue-400">
                  <input
                    type="checkbox"
                    checked={useCustomTime}
                    onChange={(e) => {
                      setUseCustomTime(e.target.checked);
                      if (e.target.checked) setSelectedTime("");
                    }}
                    className="w-4 h-4 cursor-pointer"
                  />
                  🕐 Other time (enter custom time)
                </label>
                {useCustomTime && (
                  <div className="mb-3">
                    <input
                      type="time"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                )}
              </div>

              {(selectedTime || customTime) && (
                <p className="text-zinc-400 text-sm mt-3">
                  ✓ Time: <span className="text-blue-400 font-semibold">{useCustomTime ? customTime : selectedTime}</span>
                </p>
              )}
            </div>
          )}
        </motion.div>

        {/* Submit */}
        <motion.div variants={staggerItem}>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full py-3 bg-red-600 text-white text-center rounded-lg font-semibold mb-4"
            >
              ✗ {error}
            </motion.div>
          )}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full py-3 bg-green-600 text-white text-center rounded-lg font-semibold"
            >
              ✓ Booking confirmed! We'll get back to you soon.
            </motion.div>
          ) : (
            <Button variant="primary" className="w-full" disabled={loading}>
              {loading ? "Booking..." : "Confirm Booking"}
            </Button>
          )}
        </motion.div>
      </form>
    </motion.div>
  );
}
