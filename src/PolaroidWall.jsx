import { useState, useEffect, useRef, useCallback } from "react";

const memories = [
  {
    id: 1,
    date: "Feb 24, 2024",
    title: "First date nerves",
    caption: "Couldn't stop smiling the whole night",
    image: "/photos/1.jpg",
    rotation: -4,
    offset: { x: -8, y: 0 },
  },
  {
    id: 2,
    date: "March 18, 2024",
    title: "Clay Throwing!",
    caption: "Getting down and dirty",
    image: "/photos/2.JPG",
    rotation: 3,
    offset: { x: 12, y: 5 },
  },
  {
    id: 3,
    date: "April 13, 2024",
    title: "On the run!",
    caption: "Senior year ran by too fast!",
    image: "/photos/3.jpg",
    rotation: -2,
    offset: { x: -5, y: -3 },
  },
  {
    id: 4,
    date: "May 10, 2024",
    title: "We Graduated!",
    caption: "Moving on to the next chapter",
    image: "/photos/4.jpg",
    rotation: 5,
    offset: { x: 10, y: 8 },
  },
  {
    id: 5,
    date: "June 30, 2024",
    title: "Reunited!",
    caption: "Came back to the one we love after long Asia trips",
    image: "/photos/5.jpg",
    rotation: -3,
    offset: { x: -10, y: 2 },
  },
  {
    id: 6,
    date: "July 24, 2024",
    title: "Return to Austin",
    caption: "Back to where we started",
    image: "/photos/6.jpg",
    rotation: 2,
    offset: { x: 6, y: -5 },
  },
  {
    id: 7,
    date: "August 25, 2024",
    title: "Central Park",
    caption: "Exploring NYC",
    image: "/photos/7.jpg",
    rotation: -5,
    offset: { x: -12, y: 4 },
  },
  {
    id: 8,
    date: "October 14, 2024",
    title: "Apple Picking",
    caption: "Out of all the apples, I picked you!",
    image: "/photos/8.jpg",
    rotation: 4,
    offset: { x: 8, y: -2 },
  },
  {
    id: 9,
    date: "November 3, 2025",
    title: "Candle Making",
    caption: "Two hearts still on fire",
    image: "/photos/9.JPG",
    rotation: -1,
    offset: { x: -3, y: 6 },
  },
  {
    id: 10,
    date: "Feburary 14, 2025",
    title: "Happy Valentines Day!",
    caption: "I can show you the world...",
    image: "/photos/10.JPG",
    rotation: 3,
    offset: { x: 14, y: -4 },
  },
  {
    id: 11,
    date: "March 1, 2025",
    title: "First International Trip!",
    caption: "You had me at 'cheerio!",
    image: "/photos/11.jpg",
    rotation: -4,
    offset: { x: -6, y: 3 },
  },
  {
    id: 12,
    date: "May 2, 2025",
    title: "Jam Session",
    caption: "Making music AND love",
    image: "/photos/12.jpg",
    rotation: 2,
    offset: { x: 9, y: -6 },
  },
  {
    id: 13,
    date: "June 8, 2025",
    title: "GovBall",
    caption: "Singing Sofia with Sophia",
    image: "/photos/13.jpg",
    rotation: -3,
    offset: { x: -7, y: 5 },
  },
  {
    id: 14,
    date: "June 21, 2025",
    title: "Coney Island!",
    caption: "Coney with someone Corny",
    image: "/photos/14.jpg",
    rotation: 4,
    offset: { x: 11, y: -3 },
  },
  {
    id: 15,
    date: "July 16, 2025",
    title: "Dave and Busters!",
    caption: "Fell in love with a gamer girl",
    image: "/photos/15.jpg",
    rotation: -2,
    offset: { x: -9, y: 7 },
  },
  {
    id: 16,
    date: "August 28, 2025",
    title: "1.5 Years!",
    caption: "We need to have our own Culinary Class Wars",
    image: "/photos/16.jpg",
    rotation: 5,
    offset: { x: 8, y: -6 },
  },
  {
    id: 17,
    date: "October 13, 2025",
    title: "Arboretum",
    caption: "Awww-boretum",
    image: "/photos/17.jpg",
    rotation: -4,
    offset: { x: -11, y: 2 },
  },
  {
    id: 18,
    date: "November 8, 2026",
    title: "iFLY",
    caption: "Hearts still fluttering",
    image: "/photos/18.jpg",
    rotation: 3,
    offset: { x: 13, y: -4 },
  },
];

const TAPE_COLORS = [
  "rgba(200, 180, 220, 0.55)",
  "rgba(180, 210, 200, 0.55)",
  "rgba(220, 190, 170, 0.55)",
  "rgba(190, 200, 220, 0.55)",
  "rgba(210, 200, 180, 0.55)",
];

function PinOrTape({ variant, index }) {
  if (variant === "pin") {
    const pinColors = ["#E86F5A", "#5A9EE8", "#E8C95A", "#5AE88F", "#E85AAD"];
    return (
      <div
        style={{
          position: "absolute",
          top: "-8px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
        }}
      >
        <div
          style={{
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, ${pinColors[index % pinColors.length]}dd, ${pinColors[index % pinColors.length]})`,
            boxShadow: `0 2px 4px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.3)`,
          }}
        />
        <div
          style={{
            width: "2px",
            height: "6px",
            background: "#999",
            margin: "-2px auto 0",
            borderRadius: "0 0 1px 1px",
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        top: "-6px",
        left: "50%",
        transform: `translateX(-50%) rotate(${-8 + Math.random() * 16}deg)`,
        width: "60px",
        height: "22px",
        background: TAPE_COLORS[index % TAPE_COLORS.length],
        borderRadius: "1px",
        zIndex: 3,
        backdropFilter: "blur(1px)",
      }}
    />
  );
}

function Polaroid({ memory, index, isVisible, onClick, isSelected }) {
  const attachments = ["pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape", "pin", "tape"];

  return (
    <div
      onClick={() => onClick(memory.id)}
      style={{
        transform: `rotate(${memory.rotation}deg) translate(${memory.offset.x}px, ${memory.offset.y}px) ${isVisible ? "scale(1)" : "scale(0.8)"} ${isSelected ? "scale(1.05) rotate(0deg) !important" : ""}`,
        opacity: isVisible ? 1 : 0,
        transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${index * 0.08}s`,
        cursor: "pointer",
        position: "relative",
        zIndex: isSelected ? 20 : 1,
        filter: isSelected ? "none" : "none",
      }}
    >
      <div
        style={{
          background: "#FAFAF8",
          padding: "12px 12px 44px 12px",
          boxShadow: isSelected
            ? "0 20px 50px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.1)"
            : "0 3px 12px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)",
          position: "relative",
          transition: "box-shadow 0.4s ease, transform 0.4s ease",
          width: "100%",
          maxWidth: "220px",
        }}
      >
        <PinOrTape variant={attachments[index % attachments.length]} index={index} />

        {/* Photo area */}
        <div
          style={{
            width: "100%",
            aspectRatio: "1",
            background: `linear-gradient(${135 + index * 20}deg, #E8E4DE, #D8D4CE, #E0DCD6)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={memory.image}
            alt={memory.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>

        {/* Caption area */}
        <div style={{ padding: "10px 4px 0", minHeight: "32px" }}>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "15px",
              color: "#4A4540",
              lineHeight: 1.3,
              margin: 0,
              textAlign: "center",
            }}
          >
            {memory.title}
          </p>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "11px",
              color: "#A09A90",
              margin: "2px 0 0",
              textAlign: "center",
              letterSpacing: "0.5px",
            }}
          >
            {memory.date}
          </p>
        </div>
      </div>
    </div>
  );
}

function ExpandedPolaroid({ memory, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
        animation: "backdropIn 0.3s ease-out",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#FAFAF8",
          padding: "20px 20px 60px 20px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.25), 0 8px 20px rgba(0,0,0,0.15)",
          maxWidth: "360px",
          width: "100%",
          animation: "polaroidIn 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
          position: "relative",
        }}
      >
        {/* Close hint */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "-36px",
            right: "0",
            background: "rgba(255,255,255,0.9)",
            border: "none",
            borderRadius: "50%",
            width: "28px",
            height: "28px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            color: "#666",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          ✕
        </button>

        {/* Photo area */}
        <div
          style={{
            width: "100%",
            aspectRatio: "1",
            background: "linear-gradient(135deg, #E8E4DE, #D8D4CE)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={memory.image}
            alt={memory.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>

        {/* Caption */}
        <div style={{ padding: "16px 6px 0", textAlign: "center" }}>
          <h3
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "24px",
              color: "#3A3530",
              margin: "0 0 4px",
              fontWeight: 600,
            }}
          >
            {memory.title}
          </h3>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "17px",
              color: "#6A6560",
              margin: "0 0 8px",
              lineHeight: 1.4,
            }}
          >
            {memory.caption}
          </p>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              color: "#B0AAA0",
              margin: 0,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            {memory.date}
          </p>
        </div>
      </div>
    </div>
  );
}

function StringLine({ from, to }) {
  return (
    <line
      x1={`${from}%`}
      y1="0"
      x2={`${to}%`}
      y2="100%"
      stroke="#D4CFC8"
      strokeWidth="0.8"
      strokeDasharray="4 6"
      opacity="0.4"
    />
  );
}

const NO_MESSAGES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You're breaking my heart!",
  "I'm gonna cry...",
  "You're making a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Pleeeease?",
  "NO??? 😭",
  "You're kidding right?",
];

const YES_MESSAGES = [
  "Yes!",
  "Yes!",
  "Yes!",
  "YES!",
  "YES! 💕",
  "YES!! 💕",
  "YES!!! 💕",
  "YES!!!! 😍",
  "YES!!!!! 😍",
  "YES!!!!!! 🥰",
  "YES!!!!!!! 🥰",
  "YESSSSS 💗",
  "YESSSSSS 💗",
  "YESSSSSSS 💝",
  "YESSSSSSSS 💝",
];

function ValentineGame({ onAccept }) {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const yesScale = 1 + noCount * 0.35;
  const noText = NO_MESSAGES[Math.min(noCount, NO_MESSAGES.length - 1)];
  const yesText = YES_MESSAGES[Math.min(noCount, YES_MESSAGES.length - 1)];

  const handleNo = () => {
    setNoCount((prev) => prev + 1);
  };

  const handleYes = () => {
    setAccepted(true);
    setTimeout(() => onAccept(), 2000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F5F2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=DM+Mono:wght@300;400&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heartBeat { 0%, 100% { transform: scale(1); } 14% { transform: scale(1.3); } 28% { transform: scale(1); } 42% { transform: scale(1.3); } 70% { transform: scale(1); } }
        @keyframes celebrateIn { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
        @keyframes floatUp { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-200px); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      {accepted ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            animation: "celebrateIn 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {/* Floating hearts */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "fixed",
                bottom: "-20px",
                left: `${5 + Math.random() * 90}%`,
                fontSize: `${20 + Math.random() * 24}px`,
                animation: `floatUp ${2 + Math.random() * 2}s ease-out ${Math.random() * 0.8}s forwards`,
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
              {["💕", "💗", "💝", "💖", "❤️", "🥰"][i % 6]}
            </div>
          ))}
          <div style={{ fontSize: "80px", marginBottom: "24px", animation: "heartBeat 1s ease-in-out infinite" }}>
            💝
          </div>
          <h1
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "clamp(36px, 10vw, 60px)",
              color: "#3A3530",
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            Yay!!!
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(16px, 4vw, 20px)",
              color: "#8A8580",
              fontWeight: 300,
              marginTop: "8px",
            }}
          >
            I knew you'd say yes 😊
          </p>
        </div>
      ) : (
        <>
          <div
            key={noCount}
            style={{
              width: "clamp(140px, 40vw, 200px)",
              marginBottom: "24px",
              background: "#FAFAF8",
              padding: "8px 8px 28px 8px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              transform: `rotate(${noCount === 0 ? -2 : -4 + (noCount % 5) * 2}deg)`,
              animation: noCount > 0 ? "heartBeat 0.6s ease-in-out" : "fadeUp 0.8s ease-out",
              zIndex: 1,
            }}
          >
            <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden", background: "#E8E4DE" }}>
              <img
                src={`/photos/${(noCount % 8) + 19}.jpg`}
                alt="us"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: "13px",
                color: "#A09A90",
                textAlign: "center",
                marginTop: "8px",
              }}
            >
              {noCount === 0 ? "look at us!" : "how can you say no to this?"}
            </p>
          </div>

          <h1
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "clamp(32px, 8vw, 52px)",
              color: "#3A3530",
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.2,
              marginBottom: "32px",
              animation: "fadeUp 0.8s ease-out 0.15s both",
              zIndex: 1,
            }}
          >
            Will you be my
            <br />
            Valentine?
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
              animation: "fadeUp 0.8s ease-out 0.3s both",
              zIndex: 1,
            }}
          >
            <button
              onClick={handleYes}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: `${Math.min(15 + noCount * 4, 36)}px`,
                fontWeight: 500,
                color: "#F7F5F2",
                background: "#E86F5A",
                border: "none",
                padding: `${12 + noCount * 5}px ${32 + noCount * 10}px`,
                borderRadius: "100px",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                transform: `scale(${yesScale})`,
                boxShadow: "0 4px 16px rgba(232, 111, 90, 0.3)",
              }}
            >
              {yesText}
            </button>

            <button
              onClick={handleNo}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: `${Math.max(15 - noCount * 1.5, 8)}px`,
                fontWeight: 400,
                color: "#8A8580",
                background: "transparent",
                border: "1.5px solid #D4CFC8",
                padding: `${Math.max(10 - noCount * 1.5, 4)}px ${Math.max(24 - noCount * 3, 12)}px`,
                borderRadius: "100px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                opacity: Math.max(1 - noCount * 0.1, 0.3),
              }}
            >
              {noText}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function PolaroidWall() {
  const [phase, setPhase] = useState("valentine");
  const [started, setStarted] = useState(false);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [selectedId, setSelectedId] = useState(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (!started) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setVisibleCards((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(() => {
      memories.forEach((_, i) => {
        setTimeout(() => {
          setVisibleCards((prev) => new Set([...prev, i]));
        }, i * 120);
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [started]);

  const handleClick = useCallback((id) => setSelectedId(id), []);
  const handleClose = useCallback(() => setSelectedId(null), []);
  const selectedMemory = memories.find((m) => m.id === selectedId);

  if (phase === "valentine") {
    return <ValentineGame onAccept={() => setPhase("landing")} />;
  }

  if (!started) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#F7F5F2",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=DM+Mono:wght@300;400&family=DM+Sans:wght@300;400;500&display=swap');
          @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes gentleSway { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
          @keyframes dash { to { stroke-dashoffset: -20; } }
          * { box-sizing: border-box; margin: 0; padding: 0; }
        `}</style>

        {/* Scattered background polaroids (decorative) */}
        {[
          { top: "8%", left: "5%", r: -12, o: 0.07 },
          { top: "15%", right: "8%", r: 8, o: 0.05 },
          { bottom: "20%", left: "10%", r: 6, o: 0.06 },
          { bottom: "12%", right: "5%", r: -10, o: 0.05 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              ...pos,
              width: "80px",
              height: "95px",
              background: "#FAFAF8",
              transform: `rotate(${pos.r}deg)`,
              opacity: pos.o,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ margin: "6px", background: "#E8E4DE", height: "60px" }} />
          </div>
        ))}

        <div
          style={{
            width: "100px",
            height: "120px",
            background: "#FAFAF8",
            boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "8px",
            marginBottom: "32px",
            animation: "fadeUp 0.8s ease-out, gentleSway 4s ease-in-out infinite",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "100%",
              flex: 1,
              background: "linear-gradient(135deg, #E8E4DE, #D8D4CE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            💕
          </div>
          <span style={{ fontFamily: "'Caveat', cursive", fontSize: "12px", color: "#A09A90", marginTop: "6px" }}>
            us
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: "clamp(36px, 9vw, 56px)",
            color: "#3A3530",
            fontWeight: 700,
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: "10px",
            animation: "fadeUp 0.8s ease-out 0.15s both",
            zIndex: 1,
          }}
        >
          Hey Sophia
        </h1>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(15px, 4vw, 18px)",
            color: "#8A8580",
            fontWeight: 300,
            textAlign: "center",
            maxWidth: "300px",
            lineHeight: 1.5,
            animation: "fadeUp 0.8s ease-out 0.3s both",
            zIndex: 1,
          }}
        >
          I put together some of my favorite moments of us. Click through — each one is a little piece of my heart.
        </p>

        <button
          onClick={() => setStarted(true)}
          style={{
            marginTop: "32px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            fontWeight: 400,
            color: "#3A3530",
            background: "transparent",
            border: "1.5px solid #D4CFC8",
            padding: "12px 32px",
            borderRadius: "100px",
            cursor: "pointer",
            letterSpacing: "1px",
            transition: "all 0.3s ease",
            animation: "fadeUp 0.8s ease-out 0.45s both",
            zIndex: 1,
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#3A3530";
            e.target.style.color = "#F7F5F2";
            e.target.style.borderColor = "#3A3530";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#3A3530";
            e.target.style.borderColor = "#D4CFC8";
          }}
        >
          View our wall →
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F5F2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=DM+Mono:wght@300;400&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes polaroidIn { from { opacity: 0; transform: scale(0.85) rotate(-2deg); } to { opacity: 1; transform: scale(1) rotate(0deg); } }
        @keyframes backdropIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes dash { to { stroke-dashoffset: -20; } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #D4CFC8; border-radius: 3px; }
      `}</style>

      {/* Subtle string lines */}
      <svg
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <StringLine from={15} to={25} />
        <StringLine from={50} to={45} />
        <StringLine from={80} to={75} />
      </svg>

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          padding: "48px 24px 16px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h1
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: "clamp(30px, 7vw, 44px)",
            color: "#3A3530",
            fontWeight: 700,
            marginBottom: "4px",
            animation: "fadeUp 0.6s ease-out",
          }}
        >
          Our Polaroid Wall 💕
        </h1>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            color: "#A09A90",
            fontWeight: 300,
            animation: "fadeUp 0.6s ease-out 0.1s both",
          }}
        >
          Tap a photo to see the full memory
        </p>
      </div>

      {/* Polaroid Grid */}
      <div
        ref={gridRef}
        style={{
          maxWidth: "740px",
          margin: "0 auto",
          padding: "20px 20px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
          gap: "28px 20px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {memories.map((memory, index) => (
          <div
            key={memory.id}
            ref={(el) => (cardRefs.current[index] = el)}
            data-index={index}
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: index % 3 === 1 ? "20px" : index % 3 === 2 ? "10px" : "0",
            }}
          >
            <Polaroid
              memory={memory}
              index={index}
              isVisible={visibleCards.has(index)}
              onClick={handleClick}
              isSelected={selectedId === memory.id}
            />
          </div>
        ))}
      </div>

      {/* Valentine card at bottom */}
      <div
        style={{
          textAlign: "center",
          padding: "20px 24px 60px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "#FAFAF8",
            padding: "24px 32px 32px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
            transform: "rotate(-1deg)",
            maxWidth: "320px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "4px",
              background: "linear-gradient(90deg, #E86F5A, #E8C95A, #5AE88F, #5A9EE8, #E85AAD)",
              borderRadius: "2px",
              marginBottom: "16px",
              opacity: 0.5,
            }}
          />
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "22px",
              color: "#3A3530",
              lineHeight: 1.4,
              marginBottom: "8px",
            }}
          >
            Every moment with you
            <br />
            is my favorite moment.
          </p>
          <p
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: "18px",
              color: "#A09A90",
            }}
          >
            Happy Valentine's Day, Sophia 💝
          </p>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "10px",
              color: "#C4BFB8",
              marginTop: "12px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Feb 14, 2025
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "0 24px 32px",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "12px",
          color: "#C4BFB8",
          fontWeight: 300,
        }}
      >
        made with love, just for you
      </div>

      {/* Expanded view */}
      {selectedMemory && <ExpandedPolaroid memory={selectedMemory} onClose={handleClose} />}
    </div>
  );
}
