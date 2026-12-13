import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import T from '../T.jsx';
import './impact-badge.css';

function StellarisMiniIcon({ isHovered }) {
  return (
    <motion.svg
      width="20"
      height="20"
      viewBox="0 0 32 32"
      fill="none"
      className="impact-mini-svg"
      animate={isHovered ? { rotate: [0, -8, 8, 0], scale: 1.12 } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
    >
      <defs>
        <linearGradient id="miniShieldGold" x1="6" y1="3" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="50%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#A85400" />
        </linearGradient>
      </defs>
      <path
        d="M16 3L27 7.5V15.5C27 22.4 22.3 27.6 16 29.5C9.7 27.6 5 22.4 5 15.5V7.5L16 3Z"
        fill="url(#miniShieldGold)"
        stroke="#08366D"
        strokeWidth="1.8"
      />
      <motion.path
        d="M16 9.5L18.1 13.5L22.6 14.1L19.4 17.2L20.2 21.6L16 19.4L11.8 21.6L12.6 17.2L9.4 14.1L13.9 13.5L16 9.5Z"
        fill="#FFFFFF"
        animate={isHovered ? { rotate: [0, 360] } : { rotate: 0 }}
        style={{ originX: '16px', originY: '15.5px' }}
        transition={{ duration: 0.65, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

function PrevelaMiniIcon({ isHovered }) {
  return (
    <motion.svg
      width="20"
      height="20"
      viewBox="0 0 32 32"
      fill="none"
      className="impact-mini-svg"
      animate={isHovered ? { rotate: [0, -10, 10, 0] } : { rotate: 0 }}
      transition={{ duration: 0.5 }}
    >
      <defs>
        <linearGradient id="miniPrevelaGreen" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4FF7A" />
          <stop offset="50%" stopColor="#55C118" />
          <stop offset="100%" stopColor="#226405" />
        </linearGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="12.5"
        fill="url(#miniPrevelaGreen)"
        stroke="#08366D"
        strokeWidth="1.8"
      />
      <motion.path
        d="M16 21.5C16 21.5 10.5 17.5 10.5 14C10.5 12 12 10.5 14 10.5C15.2 10.5 15.7 11.2 16 11.7C16.3 11.2 16.8 10.5 18 10.5C20 10.5 21.5 12 21.5 14C21.5 17.5 16 21.5 16 21.5Z"
        fill="#FFFFFF"
        animate={isHovered ? { scale: [1, 1.28, 1] } : { scale: 1 }}
        style={{ originX: '16px', originY: '16px' }}
        transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0, repeatDelay: 0.25 }}
      />
    </motion.svg>
  );
}

function UFCMiniIcon({ isHovered }) {
  return (
    <motion.svg
      width="20"
      height="20"
      viewBox="0 0 32 32"
      fill="none"
      className="impact-mini-svg"
      animate={isHovered ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={{ duration: 0.35 }}
    >
      <defs>
        <linearGradient id="miniUfcBlue" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8CE8FF" />
          <stop offset="50%" stopColor="#1E78D6" />
          <stop offset="100%" stopColor="#083875" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="6"
        fill="url(#miniUfcBlue)"
        stroke="#08366D"
        strokeWidth="1.8"
      />
      <motion.path
        d="M18.5 6.5L10.5 16.5H16.5L14.5 25.5L22.5 14.5H16.5L18.5 6.5Z"
        fill="#FFDF00"
        stroke="#08366D"
        strokeWidth="1"
        strokeLinejoin="round"
        animate={isHovered ? { y: [-1.5, 1.5, 0] } : { y: 0 }}
        transition={{ duration: 0.4, repeat: isHovered ? Infinity : 0 }}
      />
    </motion.svg>
  );
}

const miniByProject = {
  'stellaris-site': {
    label: '+55%',
    Icon: StellarisMiniIcon
  },
  'prevela-app': {
    label: '86,7%',
    Icon: PrevelaMiniIcon
  },
  'portal-de-servicos-ufc': {
    label: '-96%',
    Icon: UFCMiniIcon
  }
};

export default function ImpactBadge({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  const config = miniByProject[project.id];
  const metricas = project.resultados?.metricas || [];

  if (!config) return null;

  const { Icon, label } = config;

  return (
    <div
      className="impact-mini-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
    >
      <motion.span
        className={`impact-mini-thumb ${isHovered ? 'is-active' : ''}`}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon isHovered={isHovered} />
        <span className="impact-mini-value">{label}</span>
      </motion.span>

      <AnimatePresence>
        {isHovered && metricas.length > 0 && (
          <motion.div
            className="impact-tooltip"
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          >
            <div className="impact-tooltip-header">
              <T>Impacto do Projeto</T>
            </div>
            <ul className="impact-tooltip-list">
              {metricas.map((m, index) => (
                <li key={index}>
                  <strong>{m.valor}</strong> — <T>{m.rotulo}</T>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}