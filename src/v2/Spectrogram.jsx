import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Color, Object3D } from "three";

const COLS = 64;
const ROWS = 20;
const GAP = 0.36;

const LOW = new Color("#1F5BFF");
const HIGH = new Color("#7FD4FF");
const ATTACK = new Color("#FF6A45");

const bump = (y, centre, spread) => Math.exp(-((y - centre) ** 2) / spread);

// A made-up voice: syllables over time, with three moving bands of energy like real vowels.
const voice = (col, row, time) => {
  const x = col * 0.2 + time * 1.1;
  const y = row / ROWS;
  const syllable = Math.max(0, Math.sin(x * 0.95)) ** 0.6 * (0.65 + 0.35 * Math.sin(x * 0.37));
  return (
    2.9 *
    syllable *
    (bump(y, 0.14 + 0.07 * Math.sin(x * 0.5), 0.008) +
      0.7 * bump(y, 0.42 + 0.1 * Math.sin(x * 0.8 + 1), 0.007) +
      0.45 * bump(y, 0.74 + 0.06 * Math.sin(x * 0.3 + 2), 0.006))
  );
};

const noise = (col, row, time) =>
  Math.max(0, Math.sin(col * 12.9898 + row * 78.233 + time * 5)) ** 4;

const Bars = ({ attack, still }) => {
  const mesh = useRef();
  const level = useRef(attack);
  const dummy = useMemo(() => new Object3D(), []);
  const colour = useMemo(() => new Color(), []);
  const invalidate = useThree((state) => state.invalidate);

  const draw = (time) => {
    let i = 0;
    for (let col = 0; col < COLS; col++) {
      for (let row = 0; row < ROWS; row++) {
        const added = noise(col, row, time) * level.current * 1.7;
        const height = 0.08 + voice(col, row, time) + added;
        dummy.position.set((col - COLS / 2) * GAP, height / 2, (ROWS / 2 - row) * GAP);
        dummy.scale.set(0.27, height, 0.27);
        dummy.updateMatrix();
        mesh.current.setMatrixAt(i, dummy.matrix);
        colour.copy(LOW).lerp(HIGH, row / ROWS).lerp(ATTACK, Math.min(1, added * 2.2));
        mesh.current.setColorAt(i, colour);
        i++;
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
  };

  useLayoutEffect(() => draw(1), []);

  useEffect(() => {
    if (!still) return;
    level.current = attack;
    draw(1);
    invalidate();
  }, [attack, still]);

  useFrame(({ clock, camera, pointer }) => {
    if (still) return;
    level.current += (attack - level.current) * 0.1;
    camera.position.x += (pointer.x * 2.5 - camera.position.x) * 0.05;
    camera.lookAt(0, 0.6, 0);
    draw(clock.elapsedTime);
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COLS * ROWS]} frustumCulled={false}>
      <boxGeometry />
      <meshLambertMaterial />
    </instancedMesh>
  );
};

/** Animated 3D spectrogram. `attack` runs from 0 to 1 and adds adversarial noise. */
const Spectrogram = ({ attack }) => {
  const holder = useRef(null);
  const [visible, setVisible] = useState(false);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className='spectrogram' ref={holder} aria-hidden='true'>
      <Canvas
        flat
        linear
        dpr={[1, 2]}
        frameloop={still ? "demand" : visible ? "always" : "never"}
        camera={{ position: [0, 7.5, 11.5], fov: 34 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.6, 0)}
      >
        <ambientLight intensity={0.72} />
        <directionalLight position={[-4, 10, 7]} intensity={0.42} />
        <Bars attack={attack} still={still} />
      </Canvas>
    </div>
  );
};

export default Spectrogram;
