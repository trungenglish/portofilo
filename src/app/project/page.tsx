"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, Box, User, Briefcase, Code2, MessageSquare, Mail, ArrowRight, MapPin, ArrowDown, Phone, Send } from "lucide-react";

const navItems = [
    { id: "intro", label: "Intro", icon: Home, path: "/#intro" },
    { id: "studio", label: "Studio", icon: Box, path: "/#studio" },
    { id: "story", label: "Story", icon: User, path: "/#story" },
    { id: "work", label: "Work", icon: Briefcase, path: "/work" },
    { id: "craft", label: "Craft", icon: Code2, path: "/craft" },
    { id: "words", label: "Words", icon: MessageSquare, path: "/blog" },
    { id: "contact", label: "Contact", icon: Mail, path: "/#contact" },
];

export default function WorkPage() {
  return (
    <div className="p-24 text-white">
      <h1 className="text-4xl font-serif">Work Page</h1>
    </div>
  );
}