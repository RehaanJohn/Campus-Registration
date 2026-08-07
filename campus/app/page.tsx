"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import Hero from "../components/Hero";
import Events from "../components/Events";
import About from "../components/About";
import Footer from "../components/Footer";
import AIChatWidget from "../components/AIChatWidget";
import RegisterModal from "../components/RegisterModal";
import DescriptionModal from "../components/DescriptionModal";
import { EventItem, ComicBubble } from "../types";

const events: EventItem[] = [
  {
    id: 1,
    dimension: "DIMENSION 01",
    stickerTitle: "WEB FORGE",
    title: "Web-Shooter Engineering",
    category: "Hardware & R&D",
    image: "/demopic1.jpeg",
    description: "Learn to build your own synthetic webbing fluid and high-pressure mechanical shooters.",
    date: "Oct 12, 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Oscorp Labs • Hall B",
    spotsLeft: 4,
    badge: "Hot",
    instructor: "Peter Parker",
    prereqs: "Basic Physics & Chemistry",
    perks: "Take home web-shooter prototype kit",
    agenda: "Fluid chemistry formulation & pressure valve assembly.",
  },
  {
    id: 2,
    dimension: "DIMENSION 02",
    stickerTitle: "AGILITY HUD",
    title: "Urban Agility Training",
    category: "Physical Fitness",
    image: "/demopic2.jpeg",
    description: "Master the art of parkour, high-altitude drops, and acrobatics in concrete jungles.",
    date: "Oct 15, 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Daily Bugle Rooftop",
    spotsLeft: 8,
    badge: "Popular",
    instructor: "Miles Morales",
    prereqs: "Good athletic condition & high-top sneakers",
    perks: "Personalized agility telemetry report",
    agenda: "Wall-running techniques, gap jumps & shock absorption landing.",
  },
  {
    id: 3,
    dimension: "DIMENSION 03",
    stickerTitle: "SPIDER SENSE",
    title: "Spider-Sense Meditation",
    category: "Reflexes & Mind",
    image: "/demopic3.jpeg",
    description: "Enhance your danger perception and situational awareness through guided sensory meditation.",
    date: "Oct 20, 2026",
    time: "6:00 PM - 7:30 PM",
    location: "Aunt May's House",
    spotsLeft: 2,
    badge: "Limited",
    instructor: "Gwen Stacy",
    prereqs: "Open mind & comfortable athletic wear",
    perks: "Focus tea & guided soundscape tracks",
    agenda: "Blindfolded obstacle evasion & subconscious reflex trigger.",
  },
  {
    id: 4,
    dimension: "DIMENSION 04",
    stickerTitle: "ACTION LENS",
    title: "Action Photography 101",
    category: "Media & Arts",
    image: "/demopic4.jpeg",
    description: "Capture crisp shots of mid-air acrobatics and high-speed action. Camera gear provided.",
    date: "Oct 25, 2026",
    time: "3:30 PM - 6:00 PM",
    location: "Midtown High • Studio 3",
    spotsLeft: 12,
    badge: "Open",
    instructor: "J. Jonah Jameson (Guest)",
    prereqs: "Basic camera knowledge (DSLRs supplied)",
    perks: "Feature submission in Daily Bugle Gazette",
    agenda: "Shutter speed control, tracking fast targets & framing.",
  }
];

const COMIC_WORDS = ["THWIP!", "POW!", "ZAP!", "BAM!", "BOOM!", "THWIP!!"];
const COMIC_COLORS = [
  "bg-yellow-400 text-black",
  "bg-red-600 text-white",
  "bg-cyan-400 text-black",
  "bg-purple-600 text-white",
];

export default function Home() {
  // Modal states
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);
  const [descEvent, setDescEvent] = useState<EventItem | null>(null);

  // Registration Form State
  const [formData, setFormData] = useState({
    name: "",
    college: "",
    mobile: "",
    email: "",
    year: "1st Year",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Comic Action Sound Effects State
  const [bubbles, setBubbles] = useState<ComicBubble[]>([]);

  const triggerThwip = () => {
    const newBubble: ComicBubble = {
      id: Date.now(),
      text: COMIC_WORDS[Math.floor(Math.random() * COMIC_WORDS.length)],
      x: Math.floor(Math.random() * 60) + 20, // percentage x
      y: Math.floor(Math.random() * 50) + 25, // percentage y
      color: COMIC_COLORS[Math.floor(Math.random() * COMIC_COLORS.length)],
      rotation: Math.floor(Math.random() * 30) - 15,
    };
    setBubbles((prev) => [...prev, newBubble]);
    setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== newBubble.id));
    }, 1500);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerEvent) return;

    try {
      const { error } = await supabase.from("registrations").insert([
        {
          event_id: registerEvent.id,
          event_title: registerEvent.title,
          name: formData.name,
          college: formData.college,
          mobile: formData.mobile,
          email: formData.email,
          year_of_study: formData.year,
        },
      ]);

      if (error) {
        console.error("Supabase insert error:", error);
        alert("Failed to register. Please try again.");
      } else {
        setIsSubmitted(true);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("An unexpected error occurred.");
    }
  };

  const closeRegisterModal = () => {
    setRegisterEvent(null);
    setIsSubmitted(false);
    setFormData({ name: "", college: "", mobile: "", email: "", year: "1st Year" });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed text-white font-sans scroll-smooth"
      style={{ backgroundImage: "url('/spiderman-wallpaper-diagonal-swinging-light-blue-uhd-226531.jpg')" }}
    >
      <div className="bg-black/75 backdrop-blur-sm min-h-screen relative">
        <Hero bubbles={bubbles} triggerThwip={triggerThwip} />
        <Events events={events} onRegister={setRegisterEvent} onDescription={setDescEvent} />
        <About />
        <Footer />
      </div>

      {/* REGISTRATION MODAL POPUP */}
      {registerEvent && (
        <RegisterModal
          event={registerEvent}
          formData={formData}
          setFormData={setFormData}
          isSubmitted={isSubmitted}
          onSubmit={handleRegisterSubmit}
          onClose={closeRegisterModal}
        />
      )}

      {/* DESCRIPTION MODAL POPUP */}
      {descEvent && (
        <DescriptionModal
          event={descEvent}
          onClose={() => setDescEvent(null)}
          onRegister={() => {
            const evt = descEvent;
            setDescEvent(null);
            setRegisterEvent(evt);
          }}
        />
      )}

      {/* AI CHAT WIDGET */}
      <AIChatWidget />
    </div>
  );
}
