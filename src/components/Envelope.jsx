import { motion } from "framer-motion";

function Envelope({ onNext }) {
  return (
    <motion.div
      className="envelope-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="envelope"
        initial={{ scale: 0.7, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="envelope-flap">💌</div>

        <div className="envelope-content">
          <h2>To My Sister ❤️</h2>

          <p>
            A little surprise is waiting for you...
          </p>

          <button onClick={onNext}>
            Open Me 💖
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Envelope;