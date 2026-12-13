
import { useEffect, useRef, useState } from 'react';
import './ibook.css';

const VIRTUAL_W = 1024;
const VIRTUAL_H = 768;
const MOBILE_W = 390;

const KEY_ROWS = [
  Array(14).fill(1),
  [1.6, ...Array(12).fill(1), 1.6],
  [1.9, ...Array(11).fill(1), 2.1],
  [2.4, ...Array(10).fill(1), 2.6],
  [1.2, 1.2, 1.2, 1.2, 6.2, 1.2, 1.2, 1.2],
];

function Keyboard() {
  return (
    <div className="ibook-keyboard" aria-hidden="true">
      {KEY_ROWS.map((row, r) => (
        <div className="ibook-key-row" key={r}>
          {row.map((grow, k) => (
            <span
              className="ibook-key"
              style={{ flexGrow: grow }}
              key={k}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function IBookFrame({ src, title, mobile = false }) {
  const screenRef = useRef(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return undefined;

    const update = () => {
      setScale(el.clientWidth / VIRTUAL_W);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const frameW = mobile ? MOBILE_W : VIRTUAL_W;
  const frameLeft = mobile ? (VIRTUAL_W - MOBILE_W) / 2 : 0;

  return (
    <div className="ibook-stage">
      <div className="ibook">

        <div className="ibook-shadow" aria-hidden="true" />

        {/* TAMPA */}
        <div className="ibook-lid">

          <div className="ibook-bezel">

            <div
              className={`ibook-screen ${
                mobile ? 'ibook-screen--mobile' : ''
              }`}
              ref={screenRef}
            >
              <iframe
                className="ibook-iframe"
                src={src}
                title={title}
                allowFullScreen
                style={{
                  width: frameW,
                  height: VIRTUAL_H,
                  left: frameLeft,
                  transform: `scale(${scale})`,
                }}
              />

              <div
                className="ibook-glare"
                aria-hidden="true"
              />
            </div>

          </div>
        </div>

        {/* DOBRADIÇA */}
        <div className="ibook-hinge" aria-hidden="true">
          <span className="ibook-hinge-cap ibook-hinge-cap--left" />
          <span className="ibook-hinge-cap ibook-hinge-cap--right" />
        </div>

        {/* BASE */}
        <div className="ibook-base" aria-hidden="true">
          <div className="ibook-base-body">

            <span className="ibook-speaker ibook-speaker--left" />
            <span className="ibook-speaker ibook-speaker--right" />

            <Keyboard />

            <span className="ibook-trackpad" />

            <span className="ibook-trackbutton" />

            <span className="ibook-base-lip" />

            <span className="ibook-led" />

          </div>
        </div>

      </div>
    </div>
  );
}
