import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import v1 from "./assets/v1.jpg";
import v2 from "./assets/v2.jpg";
import v3 from "./assets/v3.jpg";

const memories = [
  {
    date: "14 Feb 2024",
    title: "First Valentine 🌹",
    description:
      "วันนี้อ้วนยังดื้ออยู่เลย กดไลค์ภาพสาวใส่บิกินี่ และนี่คือสิ่งที่เค้าจำได้ เท่มั้ยล่ะ อาจจะเป็นวันที่ไม่ค่อยประทับใจเท่าไหร่ แต่ก็ดีใจนะที่อ้วนมีดอกไม้ในโหลแก้วให้เค้า ยังไงก็ขอบคุณนะคะ แล้วเค้าก็ทำแตกฮรื่ออออ",
    image: v1,
  },
  {
    date: "14 Feb 2025",
    title: "Second Valentine 🐰",
    description:
      "เป็นวาเลนไทน์ที่ประทับใจที่สุด อ้วนเซอร์ไพรส์ได้น่ารักสุดๆ ของที่อ้วนซื้อให้ก็น่ารักถึงลูกโป่งมันจะแตก เค้าดีใจมากๆที่อ้วนยังอยู่กับเค้านะ แต่ก็เศร้านะสุดท้ายเราก็ต้องทิ้งทุกอย่างไปเพราะมันของรก ฝุ่นก็เยอะ อยากเก็บมากๆเลยแต่เค้าเก็บไม่ดีเอง เสียใจอะอ้วน คิดถึงอยากจะร้องไห้ 😭😭😭",
    image: v2,
  },
  {
    date: "Today",
    title: "Third Valentine 💋",
    description:
      "วันนี้เค้าไม่รู้ว่าเราจะได้อยู่ด้วยกันมั้ย หวังว่าจะยังอยู่นะ เค้าอยากอยู่กับอ้วนในทุกๆวาเลนไทน์ของชีวิต เค้าอยากให้เราเติบโตไปด้วยกัน ถึงจะทะเลาะกันบ่อย เหนื่อยใจกันบ้าง แต่เค้าไม่อยากให้อ้วนท้อนะ 🥹 อยู่กับเค้าไปจนแก่เลยนะคนเก่ง 😽",
    image: v3,
  },
];

const LoveStory = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 flex flex-col items-center py-16 px-6 relative overflow-hidden">
      
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold text-pink-700 mb-12 drop-shadow-lg text-center"
      >
        💕 Our Valentine Story 💕
      </motion.h1>

      {/* Timeline */}
      <div className="relative border-l-4 border-pink-400 pl-8 space-y-12 max-w-xl">
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.3 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            {/* Clickable Image */}
            <motion.img
              src={memory.image}
              alt={memory.title}
              className="w-full h-64 object-cover rounded-xl mb-4 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedImage(memory.image)}
              transition={{ duration: 0.4 }}
            />

            <p className="text-sm text-pink-500 font-semibold">
              {memory.date}
            </p>

            <h2 className="text-xl font-bold text-pink-700 mt-2">
              {memory.title}
            </h2>

            <p className="text-gray-600 mt-3 leading-relaxed">
              {memory.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Footer Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-16 text-2xl text-pink-700 font-semibold"
      >
        LOVE YOU NAKA 💖
      </motion.div>

      {/* Fullscreen Image Viewer */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              className="max-w-[90%] max-h-[90%] rounded-2xl shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoveStory;
