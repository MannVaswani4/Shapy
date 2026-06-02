'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { soundEngine } from '../utils/audio';
import { Plus, ArrowLeft } from 'lucide-react';
import { TextFlippingBoard } from '../ui/text-flipping-board';

export default function ClassCreate() {
  const createClass = useGameStore((state) => state.createClass);
  const setPhase = useGameStore((state) => state.setPhase);

  const [grade, setGrade] = useState(1);
  const [section, setSection] = useState('A');

  const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  const handleCreate = () => {
    soundEngine.playVictory();
    createClass(grade, section);
  };

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-black flex items-center justify-center font-nunito"
      style={{
        backgroundImage: `url('/assets/backgrounds/SelectClassBg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative w-full max-w-4xl flex items-center justify-center px-8 py-12">
        {/* Main Glass Container */}
        <div className="relative flex-1 min-h-[60vh] bg-white/5 backdrop-blur-[5px] border-2 border-white/80 rounded-[50px] shadow-2xl flex flex-col items-center p-8 pt-24 pb-12">
          
          {/* Back Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundEngine.playTap();
              setPhase('class-select');
            }}
            className="absolute top-6 left-8 z-30 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/40 text-white rounded-full transition-all shadow-md cursor-pointer"
          >
            <ArrowLeft size={18} strokeWidth={3} />
            <span className="font-bold text-sm uppercase tracking-wider">Back</span>
          </motion.button>

          {/* Header Tab */}
          <div className="absolute -top-[2px] left-1/2 -translate-x-1/2 w-80 h-20 bg-[#3C2EA8] rounded-b-[45px] flex items-center justify-center border-x-2 border-b-2 border-white/60 shadow-xl z-20">
            <span className="text-white font-black text-2xl tracking-wide uppercase">Add New Class</span>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 px-6 items-center flex-1">
            
            {/* Left Side: Selectors */}
            <div className="flex flex-col gap-6">
              {/* Grade Selector */}
              <div>
                <span className="block text-white/70 font-black text-sm uppercase tracking-widest mb-4">
                  Select Grade
                </span>
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map((g) => {
                    const isSelected = grade === g;
                    return (
                      <motion.button
                        key={g}
                        onClick={() => {
                          soundEngine.playTap();
                          setGrade(g);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-14 h-14 rounded-full border-2 flex items-center justify-center font-black text-xl transition-all shadow-md ${
                          isSelected
                            ? 'bg-[#fbd50e] border-white text-[#3C2EA8] scale-110 shadow-lg shadow-[#fbd50e]/30'
                            : 'bg-white/10 border-white/40 text-white hover:bg-white/20 hover:border-white/60'
                        }`}
                      >
                        {g}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Section Selector */}
              <div>
                <span className="block text-white/70 font-black text-sm uppercase tracking-widest mb-4">
                  Select Section
                </span>
                <div className="flex flex-wrap gap-3">
                  {sections.map((s) => {
                    const isSelected = section === s;
                    return (
                      <motion.button
                        key={s}
                        onClick={() => {
                          soundEngine.playTap();
                          setSection(s);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg transition-all shadow-md ${
                          isSelected
                            ? 'bg-[#fbd50e] border-white text-[#3C2EA8] scale-110 shadow-lg shadow-[#fbd50e]/30'
                            : 'bg-white/10 border-white/40 text-white hover:bg-white/20 hover:border-white/60'
                        }`}
                      >
                        {s}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side: Live Classroom Board Preview */}
            <div className="flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center bg-white/5 border-2 border-white/40 rounded-[35px] p-8 w-full max-w-sm shadow-2xl relative overflow-hidden backdrop-blur-[3px]">
                {/* Board Title */}
                <span className="text-white/40 font-black text-[10px] uppercase tracking-widest mb-8">
                  Classroom Preview
                </span>

                {/* Hanging Flipping Boards */}
                <div className="flex items-center gap-8 mt-2 mb-4">
                  {/* "CLASS" Board */}
                  <div className="relative">
                    {/* Rope/String attachments */}
                    <div className="absolute -top-[1000%] left-4 w-[2px] h-[1000%] bg-white/45 shadow-sm" />
                    <div className="absolute -top-[1000%] right-4 w-[2px] h-[1000%] bg-white/45 shadow-sm" />
                    <TextFlippingBoard text="CLASS" size="sm" highlighted={false} />
                  </div>

                  {/* "GradeSection" Board */}
                  <div className="relative flex gap-0.5 scale-125 origin-center">
                    {/* Rope/String attachments */}
                    <div className="absolute -top-[1000%] left-3 w-[2px] h-[1000%] bg-white/60 shadow-sm" />
                    <div className="absolute -top-[1000%] right-3 w-[2px] h-[1000%] bg-white/60 shadow-sm" />
                    <TextFlippingBoard
                      text={`${grade}`}
                      key={`grade-preview-${grade}`}
                      size="sm"
                      highlighted={true}
                    />
                    <TextFlippingBoard
                      text={section}
                      key={`section-preview-${section}`}
                      size="sm"
                      highlighted={true}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Create Button (Yellow with nice radius) */}
          <div className="mt-8 z-30">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 35px rgba(251, 213, 14, 0.45)' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleCreate}
              className="px-10 py-3 bg-[#fbd50e] hover:bg-[#ffe14d] text-[#3C2EA8] font-black text-xl rounded-[15px] border-2 border-white/80 shadow-2xl transition-all flex items-center gap-3 cursor-pointer uppercase"
            >
              <Plus size={22} strokeWidth={4} />
              Add Class
            </motion.button>
          </div>

        </div>
      </div>
    </div>
  );
}