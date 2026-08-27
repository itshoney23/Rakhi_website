import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import "./App.css";

const BROTHER_NAME = "Sister";

function Welcome({ onNext }) {
  return (
    <motion.div
      className="screen welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="flower"
        animate={{
          y: [0, -18, 0],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        🌸
      </motion.div>

      <p className="small-text">
        A little surprise for someone special...
      </p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Hey {BROTHER_NAME} ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        I made something just for you.
      </motion.p>

      <motion.button
        className="main-button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
      >
        Open Your Surprise 🎁
      </motion.button>

      <div className="floating-heart heart-one">
        💗
      </div>

      <div className="floating-heart heart-two">
        💖
      </div>

      <div className="floating-heart heart-three">
        💕
      </div>
    </motion.div>
  );
}

function Envelope({ onNext }) {
  return (
    <motion.div
      className="screen envelope-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <p className="small-text">
        Just for you...
      </p>

      <motion.div
        className="envelope"
        initial={{
          scale: 0.7,
          y: 50,
          rotate: -3,
        }}
        animate={{
          scale: 1,
          y: 0,
          rotate: 0,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 12,
        }}
      >
        <div className="envelope-top">
          💌
        </div>

        <div className="envelope-paper">
          <h2>
            To My Sister ❤️
          </h2>

          <p>
            There is something special waiting inside.
          </p>

          <motion.button
            className="main-button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
          >
            Open Me 💖
          </motion.button>
        </div>
      </motion.div>

      <p className="hint">
        Tap the button to continue ✨
      </p>
    </motion.div>
  );
}

function Memories({ onNext }) {
  const memories = [
    {
  image: "/images/m1.jpeg",
  title: "Our Memories",
  text: "Some moments that I will always keep close to my heart.",
},
    {
  image: "/images/m2.jpeg",
      title: "Our Madness",
      text: "Fights, jokes, teasing and all the crazy moments.",
    },
    {
  image: "/images/m3.jpeg",
      title: "Our Bond",
      text: "No matter how much we fight, you will always be my sister.",
    },
  ];

  return (
    <motion.div
      className="screen memories-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <p className="small-text">
        A few things about us...
      </p>

      <h1>
        Our Memories 📸
      </h1>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <motion.div
            className="memory-card"
            key={memory.title}
            initial={{
              opacity: 0,
              y: 40,
              rotate: index % 2 === 0 ? -3 : 3,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: index % 2 === 0 ? -2 : 2,
            }}
            transition={{
              delay: index * 0.2,
            }}
            whileHover={{
              scale: 1.05,
              rotate: 0,
            }}
          >
            <div className="memory-image">
              <img src={memory.image} alt={memory.title} />
            </div>

            <h3>{memory.title}</h3>

            <p>{memory.text}</p>
          </motion.div>
        ))}
      </div>

      <button
        className="main-button"
        onClick={onNext}
      >
        One More Thing 😂
      </button>
    </motion.div>
  );
}

function Quiz({ onNext }) {
  const [answer, setAnswer] = useState(null);

  const chooseAnswer = (value) => {
    setAnswer(value);

    setTimeout(() => {
      onNext();
    }, 1400);
  };

  return (
    <motion.div
      className="screen quiz-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="big-emoji">
        😂
      </div>

      <p className="small-text">
        Important question...
      </p>

      <h1>
        Who is more annoying?
      </h1>

      <p>
        Be honest, {BROTHER_NAME}! 👀
      </p>

      <div className="quiz-buttons">
        <motion.button
          className="quiz-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => chooseAnswer("me")}
        >
          Obviously Me 😇
        </motion.button>

        <motion.button
          className="quiz-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => chooseAnswer("you")}
        >
          Obviously You 😂
        </motion.button>
      </div>

      {answer && (
        <motion.div
          className="quiz-result"
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
        >
          {answer === "me"
            ? "Wrong answer! 😂"
            : "I knew you'd say that! 😏❤️"}
        </motion.div>
      )}
    </motion.div>
  );
}

function Rakhi({ onNext }) {
  const [tied, setTied] = useState(false);

  const tieRakhi = () => {
    setTied(true);

    confetti({
      particleCount: 180,
      spread: 100,
      origin: {
        y: 0.6,
      },
    });
  };

  return (
    <motion.div
      className="screen rakhi-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {!tied ? (
        <>
          <div className="big-emoji">
            🪷
          </div>

          <p className="small-text">
            Now comes the special part...
          </p>

          <h1>
            Tie Your Rakhi ❤️
          </h1>

          <p>
            Click the Rakhi and let me make my wish.
          </p>

          <motion.button
            className="rakhi-button"
            whileHover={{
              scale: 1.1,
              rotate: 5,
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={tieRakhi}
          >
            🪷
          </motion.button>
        </>
      ) : (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
        >
          <div className="big-emoji">
            🪷✨
          </div>

          <h1>
            Rakhi Tied! ❤️
          </h1>

          <p>
            May our bond always stay this beautiful.
          </p>

          <button
            className="main-button"
            onClick={onNext}
          >
            Read My Message 💌
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

function Message({ onNext }) {
  return (
    <motion.div
      className="screen message-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="letter">
        <div className="letter-heart">
          ❤️
        </div>

        <h1>Heyy didiiii ❤️</h1>

        <p>
          Ik we fight a lot, even onscreen, but genuinely this time it's harder
          for me to celebrate Rakhi without you than last year.
        </p>

        <p>
          How can I celebrate my Rakhi when my RAKHI is far away from me!!
        </p>

        <p className="love-text">
          Lovee youu and miss you soo muchh 🫀🫂
        </p>

        <button
          className="main-button"
          onClick={onNext}
        >
          One Last Surprise 🎁
        </button>
      </div>
    </motion.div>
  );
}

function Final({ onRestart }) {
  const celebrate = () => {
    confetti({
      particleCount: 300,
      spread: 160,
      startVelocity: 45,
      origin: {
        y: 0.6,
      },
    });
  };

  return (
    <motion.div
      className="screen final-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="final-rakhi"
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        🪷
      </motion.div>

      <p className="small-text">
        From your sister, with lots of love...
      </p>

      <h1>
        Happy Raksha Bandhan
      </h1>

      <h2>
        {BROTHER_NAME} ❤️
      </h2>

      <p>
        You are stuck with me forever! 😂
      </p>

      <motion.button
        className="main-button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={celebrate}
      >
        Celebrate 🎉
      </motion.button>

      <button
        className="restart-button"
        onClick={onRestart}
      >
        Watch Again 🔄
      </button>
    </motion.div>
  );
}

function App() {
  const [screen, setScreen] = useState(1);

  return (
    <main className="app">
      <AnimatePresence mode="wait">

        {screen === 1 && (
          <Welcome
            key="welcome"
            onNext={() => setScreen(2)}
          />
        )}

        {screen === 2 && (
          <Envelope
            key="envelope"
            onNext={() => setScreen(3)}
          />
        )}

        {screen === 3 && (
          <Memories
            key="memories"
            onNext={() => setScreen(4)}
          />
        )}

        {screen === 4 && (
          <Quiz
            key="quiz"
            onNext={() => setScreen(5)}
          />
        )}

        {screen === 5 && (
          <Rakhi
            key="rakhi"
            onNext={() => setScreen(6)}
          />
        )}

        {screen === 6 && (
          <Message
            key="message"
            onNext={() => setScreen(7)}
          />
        )}

        {screen === 7 && (
          <Final
            key="final"
            onRestart={() => setScreen(1)}
          />
        )}

      </AnimatePresence>
    </main>
  );
}

export default App;
