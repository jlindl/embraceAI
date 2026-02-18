"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProprietaryTech from "@/components/ProprietaryTech";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white/20">
            <Navbar />

            {/* Reusing the ProprietaryTech component which serves as the Contact Form section */}
            <ProprietaryTech />

            <Footer />
        </main>
    );
}
