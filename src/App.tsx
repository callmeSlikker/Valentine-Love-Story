import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";
import LoveStory from "./LoveStory";

const correctPassword = "01012024";

const App = () => {
  const [password, setPassword] = useState<string>("");
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (password.length === correctPassword.length) {
      if (password === correctPassword) {
        setIsCorrect(true);
      } else {
        setError(true);
        setTimeout(() => {
          setError(false);
          setPassword("");
        }, 600);
      }
    }
  }, [password]);

  const handleNumberClick = (num: string) => {
    if (password.length < correctPassword.length) {
      setPassword((prev) => prev + num);
    }
  };

  const handleDelete = () => {
    setPassword((prev) => prev.slice(0, -1));
  };

  if (isCorrect) {
    return <LoveStory />;
  }


  return (
    <div style={styles.container}>
      {/* Floating Hearts */}
      {[...Array(12)].map((_, i) => (
        <>
          {["💖", "🐰", "✨"].map((emoji, index) => (
            <motion.div
              key={`${emoji}-${i}-${index}`}
              initial={{
                y: "110vh",
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                y: "-10vh",
                opacity: [0, 1, 1, 0],
                x: [0, 20, -20, 0], // ลอยซ้ายขวาเบา ๆ
                scale: [0.8, 1, 1.1, 0.9],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 6,
              }}
              style={{
                position: "absolute",
                left: `${Math.random() * 100}%`,
                fontSize: `${20 + Math.random() * 25}px`,
                pointerEvents: "none",
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </>
      ))}

      {/* ข้อความด้านบน */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-2xl md:text-3xl font-semibold text-pink-700 mb-8 drop-shadow-lg"
      >
        💕 Happy 3rd Valentine's Day of us naka 💕
      </motion.p>

      <motion.div
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        style={styles.card}
      >
        <h1 style={styles.title}>ใส่วันแรกที่เป็นแฟนกันก่อนน๊าา จำได้ป่ะเนี่ย 🧐</h1>

        {/* Password Dots */}
        <div style={styles.dotsContainer}>
          {Array.from({ length: correctPassword.length }).map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.dot,
                backgroundColor: i < password.length ? "#e91e63" : "#fff",
              }}
            />
          ))}
        </div>

        {/* Keypad */}
        <div style={styles.keypad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              style={styles.key}
              onClick={() => handleNumberClick(num.toString())}
            >
              {num}
            </button>
          ))}

          <div />

          <button
            style={styles.key}
            onClick={() => handleNumberClick("0")}
          >
            0
          </button>

          <button style={styles.key} onClick={handleDelete}>
            ⬅︎
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100vh",
    background:
      "linear-gradient(135deg, #fbc2eb 0%, #fcd3e1 50%, #fda085 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  card: {
    background: "rgba(255,255,255,0.85)",
    padding: "40px",
    borderRadius: "25px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    zIndex: 10,
  },
  title: {
    color: "#e91e63",
    marginBottom: "20px",
  },
  dotsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  dot: {
    width: "15px",
    height: "15px",
    borderRadius: "50%",
    border: "1px solid #e91e63",
  },
  keypad: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 60px)",
    gap: "15px",
    justifyContent: "center",
  },
  key: {
    padding: "15px",
    fontSize: "18px",
    borderRadius: "15px",
    border: "none",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
  welcome: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
    fontWeight: "bold",
    background: "#ffe4ec",
  },
};

export default App;
