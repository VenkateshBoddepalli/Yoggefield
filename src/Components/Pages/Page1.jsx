import React, { useEffect, useState } from "react";
import "./Page1.css";
import ActionsScreen1 from "../../Assets/actionscreen1.png";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InfoIcon from "@mui/icons-material/Info";
import Page2 from "../Pages/Page2";
import UploadVideo from "../VideoUpload/UploadVideo";
import AOS from "aos";
import { motion } from "framer-motion";
import "aos/dist/aos.css";
import Navbar from "../Navbar/Navbar"

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function Page1() {
  const [data, setData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const stored = localStorage.getItem("contestData");
    if (stored) {
      const parsed = JSON.parse(stored);
      setData(parsed);

      const totalTime = parsed.time * 60 * 60;
      setTimeLeft(totalTime);
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("contestData");

    if (stored) {
      const parsed = JSON.parse(stored);
      setData(parsed);

      const updateTime = () => {
        const now = new Date().getTime();
        const remaining = Math.floor((parsed.endTime - now) / 1000);

        setTimeLeft(remaining > 0 ? remaining : 0);
      };

      updateTime();

      const interval = setInterval(updateTime, 1000);

      return () => clearInterval(interval);
    }
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  };

  if (!data) return <p>Loading...</p>;

  return (
    <>
     <Navbar />
      <div className="page1">
        {/* LEFT IMAGE */}
        <motion.div
          className="left"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src={data.image || ActionsScreen1} alt="banner" />
        </motion.div>

        {/* RIGHT CARDS */}
        <motion.div
          className="right"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Prize */}
          <motion.div className="card prize" variants={cardVariants}>
            <EmojiEventsIcon className="icon" />
            <p>Prize Pool</p>
            <h2>{data.prize}</h2>
          </motion.div>

          {/* Submissions */}
          <motion.div className="page1_card" variants={cardVariants}>
            <UploadFileIcon className="Page1_icon" />
            <p>Submissions</p>
            <h3>8</h3>
          </motion.div>

          {/* Time */}
          <motion.div className="page1_card" variants={cardVariants}>
            <AccessTimeIcon className="Page1_icon" />
            <p>Ends in</p>
            <h3>{timeLeft > 0 ? formatTime(timeLeft) : "Ended"}</h3>
          </motion.div>

          {/* Status */}
          <motion.div className="page1_card" variants={cardVariants}>
            <InfoIcon className="Page1_icon" />
            <p>Status</p>
            <h3>{timeLeft > 0 ? data.status : `Winner: ${data.winner}`}</h3>
          </motion.div>
        </motion.div>
      </div>

      <Page2 />
      <UploadVideo />
    </>
  );
}

export default Page1;
