import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PathwayGame() {
  const [simulation, setSimulation] = useState(null);
  const [lesson, setLesson] = useState("");
  const [simText, setSimText] = useState("");
  const [showRestart, setShowRestart] = useState(false);
  const [factIndex, setFactIndex] = useState(0);

  const lessons = {
    JiT: "⚡ Just-in-Time (JiT): Fast execution, but risky. In Raiku, this mirrors high-frequency Solana transactions—speed can win, but failures happen.",
    AoT: "🎯 Ahead-of-Time (AoT): Planned execution. Slower, but more strategic and reliable. Raiku uses this for processes that demand stability.",
    Free: "✅ Free Path: Always succeeds, but brings no rewards. In Raiku, this mirrors free or low-cost ops where certainty matters more than incentives.",
  };

  const facts = [
    "Raiku uses Solana as its foundation for ultra-fast, low-cost transactions.",
    "JiT execution in Raiku reflects the real-world tradeoff of speed vs. reliability.",
    "AoT allows Raiku to optimize for stability and predictability in Solana environments.",
    "Free paths show how some Solana operations prioritize guaranteed completion over profit.",
    "Raiku demonstrates how transaction logic can be gamified to make blockchain education fun.",
  ];

  // Rotate facts every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFactIndex((prev) => (prev + 1) % facts.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePlay = (mode) => {
    setSimulation(mode);
    setLesson("");
    setSimText("");
    setShowRestart(false);

    if (mode === "JiT") setSimText("Simulating JiT: Nodes race to validate transaction…");
    if (mode === "AoT") setSimText("Simulating AoT: Transaction queued and planned ahead…");
    if (mode === "Free") setSimText("Simulating Free Path: Guaranteed success…");

    setTimeout(() => {
      setLesson(lessons[mode]);
      setSimulation(null);
      setSimText("");
      setShowRestart(true);
    }, 2500);
  };

  const handleRestart = () => {
    setSimulation(null);
    setLesson("");
    setSimText("");
    setShowRestart(false);
  };

  const pathStyles = {
    JiT: { glow: "0 0 15px red, 0 0 40px red", color: "red" },
    AoT: { glow: "0 0 15px cyan, 0 0 40px cyan", color: "cyan" },
    Free: { glow: "0 0 15px lime, 0 0 40px lime", color: "lime" },
  };

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        textAlign: "center",
        padding: 20,
        background: "#0a0a0a",
        minHeight: "100vh",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <h1 style={{ color: "#00ffcc" }}>🚀 Raiku Pathway Simulator</h1>
      <p>Choose a path to see how Raiku mirrors blockchain transaction logic:</p>

      {/* Buttons */}
      <div style={{ display: "flex", justifyContent: "center", gap: "40px", marginTop: "30px" }}>
        {["JiT", "AoT", "Free"].map((mode, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.1, filter: "brightness(1.5)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: "150px",
              height: "80px",
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              background: "#111",
              boxShadow: pathStyles[mode].glow,
              border: `2px solid ${pathStyles[mode].color}`,
              position: "relative",
              overflow: "hidden",
            }}
            onClick={() => handlePlay(mode)}
          >
            {mode}
          </motion.div>
        ))}
      </div>

      {/* Simulation */}
      <AnimatePresence>
        {simulation && (
          <motion.div
            key="sim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ marginTop: "30px" }}
          >
            <p style={{ color: "#0ff" }}>{simText}</p>

            {simulation === "JiT" && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 40px)",
                  justifyContent: "center",
                  marginTop: "10px",
                  gap: "10px",
                }}
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      delay: i * 0.1,
                    }}
                    style={{
                      width: "30px",
                      height: "30px",
                      background: "red",
                      borderRadius: "6px",
                    }}
                  />
                ))}
              </div>
            )}

            {simulation === "AoT" && (
              <div
                style={{
                  marginTop: "10px",
                  width: "300px",
                  height: "20px",
                  background: "#222",
                  borderRadius: "10px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.5 }}
                  style={{
                    height: "100%",
                    background: "cyan",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px cyan",
                  }}
                />
              </div>
            )}

            {simulation === "Free" && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "mirror",
                }}
                style={{
                  fontSize: "48px",
                  color: "lime",
                  marginTop: "20px",
                }}
              >
                ✔
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lesson */}
      {lesson && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            marginTop: "20px",
            color: "#ff0",
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
            fontStyle: "italic",
          }}
        >
          {lesson}
        </motion.p>
      )}

      {/* Restart */}
      {showRestart && (
        <button
          onClick={handleRestart}
          style={{
            marginTop: "30px",
            padding: "8px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#f00",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Restart Simulation
        </button>
      )}

      {/* Floating Facts Panel */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#111",
          padding: "15px 20px",
          borderRadius: "10px",
          boxShadow: "0 0 15px #0ff",
          maxWidth: "280px",
          fontSize: "14px",
          color: "#0ff",
        }}
      >
        💡 Did you know? <br />
        <span style={{ color: "#fff" }}>{facts[factIndex]}</span>
      </motion.div>
    </div>
  );
}
