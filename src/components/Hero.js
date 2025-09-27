import React from "react";
import { motion } from "framer-motion";
import profileImage from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center h-screen p-6">
      <div className="mb-6 md:mb-0 md:mr-10">
        <img 
          src={profileImage} 
          alt="Deekshith P Kumar" 
          className="w-48 h-48 md:w-60 md:h-60 rounded-full shadow-lg object-cover transition-transform duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl"
        />
      </div>

      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-gray-800 bg-opacity-60 p-6 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-blue-400">
          Hi, I'm Deekshith P Kumar
        </h1>
        <p className="mt-4 text-md md:text-lg text-gray-200">
          A passionate Computer Science Student
        </p>
        <a href="#projects" className="glossy-btn mt-6 inline-block">
          View My Work
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
