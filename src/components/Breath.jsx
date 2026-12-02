import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// A calm sphere with slow surface waves. It breathes once every six seconds
// and leans toward the pointer.
function Ball({ still, color }) {
  const mesh = useRef();
  const pointer = useRef({ x: 0, y: 0 });

  const { geo, base } = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1.5, 48);
    return { geo: g, base: g.attributes.position.array.slice() };
  }, []);

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);

  const v = useMemo(() => new THREE.Vector3(), []);
  const wave = (t) => {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]);
      const n = Math.sin(v.x * 1.6 + t * 0.7) * Math.sin(v.y * 1.4 + t * 0.55) * Math.sin(v.z * 1.5 + t * 0.4);
      v.multiplyScalar(1 + n * 0.035);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };

  useEffect(() => wave(0), []);

  useFrame(({ clock }) => {
    if (still || !mesh.current) return;
    const t = clock.getElapsedTime();
    const m = mesh.current;
    m.scale.setScalar(1 + Math.sin((t / 6) * Math.PI * 2) * 0.05);
    m.rotation.y += (pointer.current.x * 0.6 - m.rotation.y) * 0.04;
    m.rotation.x += (pointer.current.y * 0.4 - m.rotation.x) * 0.04;
    wave(t);
  });

  return (
    <mesh ref={mesh} geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.05} />
    </mesh>
  );
}

export default function Breath() {
  const [live, setLive] = useState(false);
  const [tone, setTone] = useState(null); // colours come from the CSS tokens, never hard-coded here
  const [still, setStill] = useState(false);
  const [visible, setVisible] = useState(true);
  const box = useRef();

  useEffect(() => {
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    const accent = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
    setTone({ accent, bounce: accent.clone().lerp(new THREE.Color('#ffffff'), 0.22) });
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`breath${live ? ' is-live' : ''}`} ref={box} aria-hidden="true">
      <div className="breath-fallback" />
      {tone && (
      <Canvas
        className="breath-canvas"
        camera={{ fov: 32, position: [0, 0, 6] }}
        dpr={[1, 2]}
        frameloop={visible && !still ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: true }}
        onCreated={() => setLive(true)}
      >
        <hemisphereLight args={['#ffffff', tone.bounce, 1.1]} />
        <directionalLight position={[2.5, 3, 4]} intensity={2.2} />
        <Ball still={still} color={tone.accent} />
      </Canvas>
      )}
    </div>
  );
}
