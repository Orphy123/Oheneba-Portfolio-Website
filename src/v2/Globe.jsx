import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, CatmullRomCurve3, Object3D, Vector3 } from "three";

import { LAND, POINTS } from "./land";
import { places } from "./content";

const RAD = Math.PI / 180;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const START = { x: 14 * RAD, y: 22 * RAD };

const onSphere = (lat, lon, radius = 1) =>
  new Vector3(
    Math.cos(lat * RAD) * Math.sin(lon * RAD),
    Math.sin(lat * RAD),
    Math.cos(lat * RAD) * Math.cos(lon * RAD)
  ).multiplyScalar(radius);

// Unpacks the land mask into positions on the sphere.
const landPoints = () => {
  const bytes = atob(LAND);
  const points = [];
  for (let i = 0; i < POINTS; i++) {
    if (!((bytes.charCodeAt(i >> 3) >> (i & 7)) & 1)) continue;
    const y = 1 - (2 * (i + 0.5)) / POINTS;
    const ring = Math.sqrt(1 - y * y);
    points.push(new Vector3(ring * Math.sin(i * GOLDEN), y, ring * Math.cos(i * GOLDEN)));
  }
  return points;
};

const Land = () => {
  const mesh = useRef();
  const points = useMemo(landPoints, []);

  useLayoutEffect(() => {
    const dot = new Object3D();
    points.forEach((point, i) => {
      dot.position.copy(point);
      dot.lookAt(point.x * 2, point.y * 2, point.z * 2);
      dot.updateMatrix();
      mesh.current.setMatrixAt(i, dot.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [points]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, points.length]} frustumCulled={false}>
      <circleGeometry args={[0.0075, 10]} />
      <meshBasicMaterial color='#8ea8ff' />
    </instancedMesh>
  );
};

const Route = ({ from, to }) => {
  // Follow the surface between the two places, rising in the middle like a flight path.
  const curve = useMemo(() => {
    const start = onSphere(from.lat, from.lon);
    const end = onSphere(to.lat, to.lon);
    const angle = start.angleTo(end);
    const axis = start.clone().cross(end).normalize();
    const points = Array.from({ length: 33 }, (_, i) => {
      const t = i / 32;
      const height = 1.006 + angle * 0.1 * Math.sin(Math.PI * t);
      return start.clone().applyAxisAngle(axis, angle * t).multiplyScalar(height);
    });
    return new CatmullRomCurve3(points);
  }, [from, to]);

  return (
    <mesh>
      <tubeGeometry args={[curve, 64, 0.0026, 6]} />
      <meshBasicMaterial color='#ffd9b8' />
    </mesh>
  );
};

// Morning light on the top of the globe. It sits outside the spinning part, so it stays put.
const SUNLIGHT = {
  vertexShader: `
    varying vec3 facing;
    void main() {
      facing = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    varying vec3 facing;
    void main() {
      float light = pow(max(dot(normalize(facing), normalize(vec3(0.0, 1.0, 0.1))), 0.0), 2.2);
      gl_FragColor = vec4(1.0, 0.62, 0.4, light * 0.62);
    }`,
};

const Sunlight = () => (
  <mesh>
    <sphereGeometry args={[1.003, 64, 64]} />
    <shaderMaterial args={[SUNLIGHT]} transparent depthWrite={false} blending={AdditiveBlending} />
  </mesh>
);

const Pin = ({ place, active, onSelect }) => {
  const ring = useRef();
  const position = useMemo(() => onSphere(place.lat, place.lon, 1.012), [place]);
  const group = useRef();

  useLayoutEffect(() => {
    group.current.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), position.clone().normalize());
  }, [position]);

  useFrame(({ clock, camera }) => {
    group.current.scale.setScalar(1 / camera.zoom); // Pins stay the same size up close.
    const beat = active ? (clock.elapsedTime * 0.7) % 1 : 0;
    ring.current.scale.setScalar(1 + beat * 1.6);
    ring.current.material.opacity = active ? 0.8 * (1 - beat) : 0;
  });

  return (
    <group ref={group} position={position}>
      <mesh>
        <circleGeometry args={[active ? 0.026 : 0.019, 24]} />
        <meshBasicMaterial color={place.colour} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.03, 0.037, 32]} />
        <meshBasicMaterial color={place.colour} transparent depthWrite={false} />
      </mesh>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          if (event.delta < 6) onSelect(place.name);
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <circleGeometry args={[0.045, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
};

const World = ({ focus, shown, onSelect, still }) => {
  const world = useRef();
  const motion = useRef({ target: null, drag: null, speed: 0, zoom: 1 });
  const { gl, camera, invalidate } = useThree();

  // Turn to face the chosen place, going the short way round.
  useEffect(() => {
    const place = places.find(({ name }) => name === focus?.name);
    if (!place) return;
    const now = world.current.rotation;
    const turn = -place.lon * RAD - now.y;
    motion.current.target = {
      x: place.lat * RAD * 0.8,
      y: now.y + Math.atan2(Math.sin(turn), Math.cos(turn)),
    };
    motion.current.zoom = place.zoom ?? 1;
    if (still) {
      now.set(motion.current.target.x, motion.current.target.y, 0);
      camera.zoom = motion.current.zoom;
      camera.updateProjectionMatrix();
    }
    invalidate();
  }, [focus, still, camera, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    const m = motion.current;

    const down = (event) => {
      m.drag = { x: event.clientX, y: event.clientY };
      m.speed = 0;
    };
    const move = (event) => {
      if (!m.drag) return;
      const dx = event.clientX - m.drag.x;
      const dy = event.clientY - m.drag.y;
      if (dx || dy) m.target = null;
      const scale = 2.6 / canvas.clientHeight / camera.zoom;
      const { rotation } = world.current;
      rotation.y += dx * scale;
      rotation.x = Math.max(-1.1, Math.min(1.1, rotation.x + dy * scale));
      m.speed = dx * scale;
      m.drag = { x: event.clientX, y: event.clientY };
      invalidate();
    };
    const up = () => (m.drag = null);

    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      document.body.style.cursor = "";
    };
  }, [gl, camera, invalidate]);

  useFrame((_, delta) => {
    const m = motion.current;
    if (still) return;
    const step = Math.min(delta, 0.05);
    if (Math.abs(m.zoom - camera.zoom) > 0.001) {
      camera.zoom += (m.zoom - camera.zoom) * (1 - Math.exp(-step * 3));
      camera.updateProjectionMatrix();
    }
    if (m.drag) return;
    const { rotation } = world.current;
    if (m.target) {
      const ease = 1 - Math.exp(-step * 4);
      rotation.x += (m.target.x - rotation.x) * ease;
      rotation.y += (m.target.y - rotation.y) * ease;
      return;
    }
    m.speed *= Math.exp(-step * 3);
    rotation.y += m.speed + step * 0.07;
  });

  return (
    <group ref={world} rotation={[START.x, START.y, 0]}>
      <mesh>
        <sphereGeometry args={[0.995, 64, 64]} />
        <meshBasicMaterial color='#12183a' />
      </mesh>
      <Land />
      {places.slice(1).map((place) => (
        <Route key={place.name} from={places[0]} to={place} />
      ))}
      {places.map((place) => (
        <Pin key={place.name} place={place} active={place.name === shown} onSelect={onSelect} />
      ))}
    </group>
  );
};

/** Dotted globe. Drag to spin it, or click a pin to fly to that place. */
const Globe = ({ focus, shown, onSelect }) => {
  const holder = useRef(null);
  const [visible, setVisible] = useState(true);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className='globe' ref={holder} aria-hidden='true'>
      <Canvas
        flat
        dpr={[1, 2]}
        frameloop={still ? "demand" : visible ? "always" : "never"}
        camera={{ position: [0, 0, 4.4], fov: 31 }}
      >
        <Sunlight />
        <World focus={focus} shown={shown} onSelect={onSelect} still={still} />
      </Canvas>
    </div>
  );
};

export default Globe;
