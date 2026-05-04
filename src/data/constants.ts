/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Terminal, 
  Database, 
  Cloud, 
  Code2, 
  Box, 
  Cpu, 
  Lock,
} from "lucide-react";
import React from 'react';

const concurrentJobSchedulerImage = new URL("./Concurrent Job Scheduler.png", import.meta.url).href;
const objectTrackingSortImage = new URL("./Object Tracking SORT.jpg", import.meta.url).href;
const ycDirectoryImage = new URL("./YC Directory.jpg", import.meta.url).href;
const audioClassifierImage = new URL("./Audio Classifier.jpeg", import.meta.url).href;
const gestureControlledMouseImage = new URL("./Gesture Controlled Mouse.jpg", import.meta.url).href;
const unetFromScratchImage = new URL("./UNet From Scratch.png", import.meta.url).href;
const whatsappAnalyserImage = new URL("./Whatsapp Analyser.png", import.meta.url).href;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Stack", href: "/stack" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export const PROJECTS = [
  {
    id: "01",
    tag: "DISTRIBUTED SYSTEMS",
    title: "Concurrent Job Scheduler",
    description: "Built scalable, fault-tolerant workflows processing thousands of records weekly using Java, Spring Boot, AWS Lambda, and DynamoDB Streams. Optimized throughput and system reliability.",
    image: concurrentJobSchedulerImage,
    tech: ["Java", "Spring Boot", "AWS Lambda", "DynamoDB"],
    link: "https://github.com/ChadRabbit/Concurrent-Job-Scheduler"
  },
  {
    id: "02",
    tag: "AI / COMPUTER VISION",
    title: "Object Tracking SORT",
    description: "Real-time object tracking pipeline combining detection and tracking algorithms. Processed 1000+ image frames, optimizing computational efficiency and improving tracking accuracy.",
    image: objectTrackingSortImage,
    tech: ["YOLOv5", "PyTorch", "OpenCV", "Python"],
    link: "https://github.com/ChadRabbit/Object_Tracking_SORT"
  },
  {
    id: "03",
    tag: "FULL-STACK",
    title: "YC Directory",
    description: "Scalable Next.js application with server-side rendering and Sanity.io. Integrated GitHub OAuth and reduced content update latency by 80%.",
    image: ycDirectoryImage,
    tech: ["Next.js", "React", "Sanity.io", "NextAuth"],
    link: "https://github.com/ChadRabbit/yc_directory"
  },
  {
    id: "04",
    tag: "AUDIO ANALYSIS",
    title: "Audio Classifier",
    description: "Deep learning based audio classification system using ResNet architectures. Capable of classifying musical genres and environmental sounds.",
    image: audioClassifierImage,
    tech: ["Python", "PyTorch", "Librosa", "Deep Learning"],
    link: "https://github.com/ChadRabbit/audio-classifier"
  },
  {
    id: "05",
    tag: "INTERACTIVE AI",
    title: "Gesture Controlled Mouse",
    description: "Computer vision application that allows controlling mouse pointer using hand gestures. Implemented using MediaPipe and OpenCV.",
    image: gestureControlledMouseImage,
    tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    link: "https://github.com/ChadRabbit/Gesture-Controlled-Mouse-Pointer"
  },
  {
    id: "08",
    tag: "DEEP LEARNING",
    title: "UNet From Scratch",
    description: "Native implementation of the U-Net architecture for medical image segmentation without high-level library abstractions.",
    image: unetFromScratchImage,
    tech: ["Python", "PyTorch", "NumPy", "Deep Learning"],
    link: "https://github.com/ChadRabbit/UNet-From-Scratch"
  },
  {
    id: "09",
    tag: "DATA ANALYSIS",
    title: "Whatsapp Analyser",
    description: "Tool to visualize and extract insights from exported WhatsApp chat data including activity reports and sentiment analysis.",
    image: whatsappAnalyserImage,
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    link: "https://github.com/ChadRabbit/Whatsapp-Chat-Analyser"
  },
];

export const EXPERIENCES = [
  {
    company: "Amazon",
    role: "SDE Intern",
    period: "July 2025 – December 2025",
    location: "Bengaluru, Karnataka",
    points: [
      "Built a scalable data processing pipeline using Python and SQL to transform raw datasets into analytics-ready outputs.",
      "Implemented data validation and filtering logic, reducing low-quality data by 50% and improving data reliability.",
      "Performed root-cause analysis on data inconsistencies, improving freshness and correctness of critical datasets.",
      "Eliminated stale data accumulation in a Distributed Job Scheduler, reducing records by 87% on first production run."
    ]
  }
];

export const TECH_STACK_DATA = {
  languages: [
    { name: "Java", icon: React.createElement(Terminal, { className: "w-4 h-4" }) },
    { name: "Python", icon: React.createElement(Terminal, { className: "w-4 h-4" }) },
    { name: "C++", icon: React.createElement(Terminal, { className: "w-4 h-4" }) },
    { name: "JavaScript", icon: React.createElement(Terminal, { className: "w-4 h-4" }) },
    { name: "SQL", icon: React.createElement(Database, { className: "w-4 h-4" }) },
  ],
  frameworks: [
    { name: "Spring Boot", icon: React.createElement(Box, { className: "w-4 h-4" }) },
    { name: "Next.js", icon: React.createElement(Code2, { className: "w-4 h-4" }) },
    { name: "React", icon: React.createElement(Box, { className: "w-4 h-4" }) },
    { name: "Express", icon: React.createElement(Code2, { className: "w-4 h-4" }) },
  ],
  cloud: [
    { name: "AWS Lambda", icon: React.createElement(Cloud, { className: "w-4 h-4" }) },
    { name: "DynamoDB", icon: React.createElement(Database, { className: "w-4 h-4" }) },
    { name: "S3", icon: React.createElement(Box, { className: "w-4 h-4" }) },
    { name: "EventBridge", icon: React.createElement(Cloud, { className: "w-4 h-4" }) },
  ]
};

export const PRINCIPLES = [
  { icon: React.createElement(Cpu, { className: "w-10 h-10" }), title: "Architecture", desc: "Designing resilient, scalable systems using microservices and event-driven patterns that stand the test of load." },
  { icon: React.createElement(Terminal, { className: "w-10 h-10" }), title: "Performance", desc: "Optimizing every byte. From database indexing to frontend bundle sizes, performance is a primary feature." },
  { icon: React.createElement(Lock, { className: "w-10 h-10" }), title: "Security", desc: "Implementing zero-trust architecture and rigorous encryption standards for mission-critical applications." }
];
