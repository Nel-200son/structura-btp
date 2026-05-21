import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ─── PROCEDURAL NOISE TEXTURE GENERATOR ────────────────── */
let noiseTexture = null;
function getNoiseTexture() {
  if (typeof window === 'undefined') return null;
  if (!noiseTexture) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    const imgData = ctx.getImageData(0, 0, 128, 128);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 35;
      data[i] = 128 + noise;
      data[i + 1] = 128 + noise;
      data[i + 2] = 128 + noise;
    }
    ctx.putImageData(imgData, 0, 0);
    noiseTexture = new THREE.CanvasTexture(canvas);
    noiseTexture.wrapS = THREE.RepeatWrapping;
    noiseTexture.wrapT = THREE.RepeatWrapping;
    noiseTexture.repeat.set(6, 6);
  }
  return noiseTexture;
}

/* ─── AIRCRAFT WARNING BEACON ───────────────────────────── */
function AircraftBeacon({ position }) {
  const matRef = useRef();
  useFrame((state) => {
    if (matRef.current) {
      const t = state.clock.getElapsedTime();
      // Sharp double blink typical of aircraft warning lights
      const cycle = (t * 2) % 2;
      const lightOn = cycle < 0.25 || (cycle > 0.45 && cycle < 0.7);
      matRef.current.emissiveIntensity = lightOn ? 3.5 : 0.0;
    }
  });
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.09, 8, 8]} />
      <meshBasicMaterial ref={matRef} color="#FF1A1A" />
    </mesh>
  );
}

/* ─── WINDOW ─────────────────────────────────────────────── */
function Window({ position }) {
  const matRef = useRef();
  useFrame((s) => {
    if (matRef.current) {
      const t = s.clock.getElapsedTime();
      const off = (position[0] * 1.7 + position[1] * 2.3) % 7;
      matRef.current.emissiveIntensity = 0.5 + Math.sin(t * 1.2 + off) * 0.4;
    }
  });
  return (
    <mesh position={position}>
      <planeGeometry args={[0.26, 0.5]} />
      <meshStandardMaterial
        ref={matRef}
        color="#FFF5D0"
        emissive="#FFE8B0"
        emissiveIntensity={0.7}
        roughness={0.05}
        metalness={0.9}
      />
    </mesh>
  );
}

/* ─── WINDOW GRID ────────────────────────────────────────── */
function WindowGrid({ w, h, d, floors, cols }) {
  const wins = useMemo(() => {
    const arr = [];
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * (w / cols);
        const y = (f - (floors - 1) / 2) * (h / floors) + 0.15;
        arr.push([x, y, d / 2 + 0.02]);
      }
    }
    return arr;
  }, [w, h, d, floors, cols]);
  return <>{wins.map((p, i) => <Window key={i} position={p} />)}</>;
}

/* ─── BALCONY SLAB ───────────────────────────────────────── */
function Balconies({ w, h, d, count }) {
  const noise = getNoiseTexture();
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const y = -h / 2 + ((i + 1) / (count + 1)) * h;
        return (
          <mesh key={i} position={[0, y, d / 2 + 0.2]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.5, 0.1, 0.4]} />
            <meshStandardMaterial color="#C8BFB0" bumpMap={noise} bumpScale={0.01} roughness={0.8} />
          </mesh>
        );
      })}
    </>
  );
}

/* ─── BUILDING TYPES ─────────────────────────────────────── */

// Modern glass-and-concrete tower with setbacks
function TowerModern({ h, w, d }) {
  const floors = Math.floor(h / 2);
  const cols = Math.max(2, Math.floor(w * 1.2));
  const noise = getNoiseTexture();
  return (
    <group>
      {/* Base podium */}
      <mesh position={[0, -h / 2 + 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 1.2, 3, d + 1.2]} />
        <meshStandardMaterial color="#AFA89A" bumpMap={noise} bumpScale={0.015} roughness={0.85} />
      </mesh>
      {/* Ground floor columns */}
      {[-w / 2 + 0.4, 0, w / 2 - 0.4].map((cx, i) => (
        <mesh key={i} position={[cx, -h / 2 + 3.2, d / 2 + 0.15]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.8, 8]} />
          <meshStandardMaterial color="#CFB53B" roughness={0.2} metalness={0.8} />
        </mesh>
      ))}
      {/* Main shaft */}
      <mesh position={[0, h * 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h * 0.75, d]} />
        <meshStandardMaterial color="#D2CDC5" bumpMap={noise} bumpScale={0.02} roughness={0.8} />
      </mesh>
      {/* Upper setback */}
      <mesh position={[0, h / 2 - h * 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[w * 0.7, h * 0.2, d * 0.7]} />
        <meshStandardMaterial color="#C3BEB4" bumpMap={noise} bumpScale={0.015} roughness={0.8} />
      </mesh>
      {/* Rooftop tech (water tank) */}
      <mesh position={[w * 0.2, h / 2 + 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 1.2, 12]} />
        <meshStandardMaterial color="#7E7C74" roughness={0.6} metalness={0.4} />
      </mesh>
      {/* Antenna */}
      <mesh position={[-w * 0.1, h / 2 + 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 2, 6]} />
        <meshStandardMaterial color="#CFB53B" roughness={0.2} metalness={0.9} />
      </mesh>
      {/* Warning Beacon */}
      <AircraftBeacon position={[-w * 0.1, h / 2 + 2.2, 0]} />
      {/* Windows on main shaft */}
      <WindowGrid w={w} h={h * 0.75} d={d} floors={Math.max(3, floors - 2)} cols={cols} />
      {/* Balconies */}
      <Balconies w={w} h={h * 0.75} d={d} count={Math.floor(h / 6)} />
    </group>
  );
}

// Classic residential block
function BlockResidential({ h, w, d }) {
  const floors = Math.floor(h / 2.5);
  const cols = Math.max(2, Math.floor(w));
  const noise = getNoiseTexture();
  return (
    <group>
      {/* Main body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#D4CEC3" bumpMap={noise} bumpScale={0.02} roughness={0.85} />
      </mesh>
      {/* Flat parapet roof */}
      <mesh position={[0, h / 2 + 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.15, 0.2, d + 0.15]} />
        <meshStandardMaterial color="#BDB7AD" bumpMap={noise} bumpScale={0.01} roughness={0.9} />
      </mesh>
      {/* Vertical facade bands */}
      {Array.from({ length: cols }).map((_, i) => {
        const x = (i - (cols - 1) / 2) * (w / cols);
        return (
          <mesh key={i} position={[x, 0, d / 2 + 0.03]} castShadow>
            <boxGeometry args={[0.08, h, 0.06]} />
            <meshStandardMaterial color="#C5BEB2" bumpMap={noise} bumpScale={0.01} roughness={0.9} />
          </mesh>
        );
      })}
      {/* Warning Beacon */}
      <AircraftBeacon position={[0, h / 2 + 0.25, 0]} />
      {/* Windows */}
      <WindowGrid w={w} h={h} d={d} floors={floors} cols={cols} />
      {/* Balcony slabs */}
      <Balconies w={w} h={h} d={d} count={Math.max(1, Math.floor(h / 5))} />
    </group>
  );
}

// Office building with glass curtain wall effect
function OfficeBlock({ h, w, d }) {
  const floors = Math.floor(h / 1.8);
  const cols = Math.max(3, Math.floor(w * 1.5));
  const noise = getNoiseTexture();
  return (
    <group>
      {/* Main body - highly reflective glass facade */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#94AAB8" roughness={0.05} metalness={0.95} />
      </mesh>
      {/* Horizontal floor bands */}
      {Array.from({ length: floors }).map((_, i) => {
        const y = -h / 2 + (i / floors) * h;
        return (
          <mesh key={i} position={[0, y, d / 2 + 0.04]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.05, 0.08, 0.08]} />
            <meshStandardMaterial color="#8E9EA8" bumpMap={noise} bumpScale={0.01} roughness={0.7} />
          </mesh>
        );
      })}
      {/* Rooftop crown */}
      <mesh position={[0, h / 2 + 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.3, 0.6, d + 0.3]} />
        <meshStandardMaterial color="#8E9EA8" bumpMap={noise} bumpScale={0.015} roughness={0.7} metalness={0.5} />
      </mesh>
      {/* Warning Beacon */}
      <AircraftBeacon position={[0, h / 2 + 0.65, 0]} />
      <WindowGrid w={w} h={h} d={d} floors={floors} cols={cols} />
    </group>
  );
}

// BTP Theme: Building under construction (bare structure)
function UnderConstruction({ h, w, d }) {
  const floors = Math.max(3, Math.floor(h / 3));
  const floorHeight = h / floors;
  const noise = getNoiseTexture();

  return (
    <group>
      {/* Base foundation / piles */}
      <mesh position={[0, -h / 2 + 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.4, 1, d + 0.4]} />
        <meshStandardMaterial color="#888580" bumpMap={noise} bumpScale={0.03} roughness={0.9} />
      </mesh>

      {/* Central concrete core shaft (typical of high-rises under construction) */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[w * 0.35, h + 1.5, d * 0.35]} />
        <meshStandardMaterial color="#7E7A74" bumpMap={noise} bumpScale={0.02} roughness={0.95} />
      </mesh>

      {/* Protruding rebars at the top of the core shaft */}
      {[-w * 0.12, w * 0.12].map((rx) =>
        [-d * 0.12, d * 0.12].map((rz, idx) => (
          <mesh key={`core-rebar-${idx}`} position={[rx, h / 2 + 1.2, rz]} castShadow>
            <cylinderGeometry args={[0.015, 0.015, 1.0, 4]} />
            <meshStandardMaterial color="#8B5A2B" metalness={0.8} roughness={0.4} />
          </mesh>
        ))
      )}

      {/* Slabs and pillars */}
      {Array.from({ length: floors }).map((_, f) => {
        const y = -h / 2 + f * floorHeight + floorHeight / 2;
        return (
          <group key={f} position={[0, y, 0]}>
            {/* Floor slab */}
            <mesh position={[0, -floorHeight / 2 + 0.05, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, 0.15, d]} />
              <meshStandardMaterial color="#9E9A93" bumpMap={noise} bumpScale={0.03} roughness={0.95} />
            </mesh>

            {/* Pillars */}
            {[-w / 2 + 0.3, w / 2 - 0.3].map((px) =>
              [-d / 2 + 0.3, d / 2 - 0.3].map((pz, idx) => (
                <group key={`${px}-${pz}-${idx}`}>
                  <mesh position={[px, 0, pz]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.08, 0.08, floorHeight - 0.15, 8]} />
                    <meshStandardMaterial color="#8E8A83" bumpMap={noise} bumpScale={0.03} roughness={0.9} />
                  </mesh>
                  {/* Protruding rebar steels at the topmost floor */}
                  {f === floors - 1 && (
                    <mesh position={[px, floorHeight / 2 + 0.4, pz]} castShadow>
                      <cylinderGeometry args={[0.015, 0.015, 0.8, 4]} />
                      <meshStandardMaterial color="#8B5A2B" metalness={0.8} roughness={0.4} />
                    </mesh>
                  )}
                </group>
              ))
            )}

            {/* Metal scaffolding cross-beams (sides) */}
            {f < floors - 1 && (
              <group position={[0, 0, d / 2 + 0.01]}>
                <mesh position={[-w / 4, 0, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
                  <cylinderGeometry args={[0.02, 0.02, floorHeight * 1.3]} />
                  <meshStandardMaterial color="#CFB53B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[-w / 4, 0, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
                  <cylinderGeometry args={[0.02, 0.02, floorHeight * 1.3]} />
                  <meshStandardMaterial color="#CFB53B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[w / 4, 0, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
                  <cylinderGeometry args={[0.02, 0.02, floorHeight * 1.3]} />
                  <meshStandardMaterial color="#CFB53B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[w / 4, 0, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
                  <cylinderGeometry args={[0.02, 0.02, floorHeight * 1.3]} />
                  <meshStandardMaterial color="#CFB53B" metalness={0.9} roughness={0.2} />
                </mesh>
              </group>
            )}

            {/* Safety orange mesh net wrapping the top 2 active floors */}
            {(f === floors - 2 || f === floors - 3) && (
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[w + 0.04, floorHeight - 0.1, d + 0.04]} />
                <meshStandardMaterial color="#FF5500" transparent opacity={0.45} wireframe />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Top roof slab */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.15, d]} />
        <meshStandardMaterial color="#9E9A93" bumpMap={noise} bumpScale={0.03} roughness={0.95} />
      </mesh>
      
      {/* Warning Beacon */}
      <AircraftBeacon position={[0, h / 2 + 0.15, 0]} />
    </group>
  );
}

/* ─── PROCEDURAL GREEN TREES ────────────────────────────── */
function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 1, 8]} />
        <meshStandardMaterial color="#5C4033" roughness={0.9} />
      </mesh>
      {/* Canopy Layer 1 */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <dodecahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color="#2E5A1C" roughness={0.8} />
      </mesh>
      {/* Canopy Layer 2 */}
      <mesh position={[0, 1.7, 0]} scale={[0.7, 0.7, 0.7]} castShadow>
        <dodecahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color="#3F7A26" roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ─── CROSSWALK (ZEBRA CROSSING) ────────────────────────── */
function Crosswalk({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      {Array.from({ length: 6 }).map((_, i) => {
        const offset = (i - 2.5) * 0.45;
        return (
          <mesh key={i} position={[offset, 0.004, 0]}>
            <planeGeometry args={[0.2, 0.8]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─── ANIMATED CAR (TRAFFIC) ────────────────────────────── */
function Car({ color, direction, road }) {
  const ref = useRef();
  const speed = useRef(4 + Math.random() * 4);
  const pos = useRef((Math.random() - 0.5) * 100); // Randomize initial positions along the road

  useFrame((state, delta) => {
    if (!ref.current) return;
    
    pos.current += speed.current * direction * delta;
    
    if (direction === 1 && pos.current > 60) {
      pos.current = -60;
      speed.current = 4 + Math.random() * 4;
    } else if (direction === -1 && pos.current < -60) {
      pos.current = 60;
      speed.current = 4 + Math.random() * 4;
    }

    if (road === 'ns') {
      ref.current.position.z = pos.current;
      ref.current.position.x = direction === 1 ? 0.8 : -0.8;
      ref.current.rotation.y = direction === 1 ? 0 : Math.PI;
    } else {
      ref.current.position.x = pos.current;
      ref.current.position.z = direction === 1 ? -0.8 : 0.8;
      ref.current.rotation.y = direction === 1 ? Math.PI / 2 : -Math.PI / 2;
    }
  });

  return (
    <group ref={ref} position={[0, 0.05, 0]}>
      {/* Car chassis */}
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[0.35, 0.18, 0.75]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Car cabin */}
      <mesh position={[0, 0.26, -0.05]} castShadow>
        <boxGeometry args={[0.3, 0.14, 0.4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.1} metalness={0.9} />
      </mesh>
      {/* Wheels */}
      {[-0.18, 0.18].map((wx) =>
        [-0.22, 0.22].map((wz) => (
          <mesh key={`${wx}-${wz}`} position={[wx, 0.06, wz]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.06, 6]} />
            <meshStandardMaterial color="#111" roughness={0.9} />
          </mesh>
        ))
      )}
    </group>
  );
}

/* ─── ANIMATED BUILDING (rising from ground) ─────────────── */
function Building({ position, dimensions, delay, type }) {
  const [active, setActive] = useState(false);
  const groupRef = useRef();
  const { w, h, d } = dimensions;
  const currentY = useRef(-35);
  const targetY = position[1];

  useEffect(() => {
    const t = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useFrame((_, delta) => {
    if (active && groupRef.current) {
      currentY.current = THREE.MathUtils.lerp(currentY.current, targetY, 0.035);
      groupRef.current.position.y = currentY.current;
    }
  });

  const Body =
    type === 'office'
      ? OfficeBlock
      : type === 'tower'
      ? TowerModern
      : type === 'construction'
      ? UnderConstruction
      : BlockResidential;

  return (
    <group position={[position[0], 0, position[2]]}>
      <group ref={groupRef} position={[0, -35, 0]}>
        <Body h={h} w={w} d={d} />
      </group>
    </group>
  );
}

/* ─── CRANE ──────────────────────────────────────────────── */
function Crane({ position }) {
  const groupRef = useRef();
  const noise = getNoiseTexture();
  useFrame((s) => {
    if (groupRef.current)
      groupRef.current.rotation.y = Math.sin(s.clock.getElapsedTime() * 0.15) * 0.6;
  });
  return (
    <group position={position}>
      {/* Main vertical mast (tower) */}
      <mesh position={[0, 9, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 18, 0.55]} />
        <meshStandardMaterial color="#CFB53B" roughness={0.4} metalness={0.7} />
      </mesh>
      
      {/* Cabin and jib arm group */}
      <group ref={groupRef} position={[0, 18.2, 0]}>
        {/* Cabin */}
        <mesh position={[0.4, 0.4, 0]} castShadow>
          <boxGeometry args={[1.1, 0.9, 0.9]} />
          <meshStandardMaterial color="#4A4E51" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Counterweight jib (back) */}
        <mesh position={[-3, 0.4, 0]} castShadow>
          <boxGeometry args={[6, 0.35, 0.35]} />
          <meshStandardMaterial color="#CFB53B" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Counterweight blocks */}
        <mesh position={[-5.2, 0.05, 0]} castShadow>
          <boxGeometry args={[1.4, 0.7, 0.7]} />
          <meshStandardMaterial color="#7E7C74" bumpMap={noise} bumpScale={0.02} roughness={0.9} />
        </mesh>
        {/* Main jib arm (front) */}
        <mesh position={[6.5, 0.4, 0]} castShadow>
          <boxGeometry args={[13, 0.35, 0.35]} />
          <meshStandardMaterial color="#CFB53B" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Apex (tower top) */}
        <mesh position={[0, 1.6, 0]} castShadow>
          <boxGeometry args={[0.28, 2.2, 0.28]} />
          <meshStandardMaterial color="#CFB53B" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Beacon on top apex */}
        <AircraftBeacon position={[0, 2.8, 0]} />
        {/* Cable hook trolley */}
        <group position={[7.5, -2.5, 0]}>
          <mesh>
            <cylinderGeometry args={[0.02, 0.02, 5]} />
            <meshStandardMaterial color="#4A4E51" metalness={0.8} />
          </mesh>
          {/* Load/hook block */}
          <mesh position={[0, -2.7, 0]} castShadow>
            <boxGeometry args={[0.3, 0.4, 0.3]} />
            <meshStandardMaterial color="#CFB53B" roughness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ─── DUST PARTICLES ─────────────────────────────────────── */
function Particles({ count }) {
  const ref = useRef();
  const [pos, speeds] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const sp = [];
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 50;
      p[i * 3 + 1] = Math.random() * 22;
      p[i * 3 + 2] = (Math.random() - 0.5) * 50;
      sp.push({ y: 0.008 + Math.random() * 0.015, x: (Math.random() - 0.5) * 0.01, z: (Math.random() - 0.5) * 0.01 });
    }
    return [p, sp];
  }, [count]);

  useFrame(() => {
    if (!ref.current) return;
    const attr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      attr.setY(i, attr.getY(i) + speeds[i].y);
      attr.setX(i, attr.getX(i) + speeds[i].x);
      attr.setZ(i, attr.getZ(i) + speeds[i].z);
      if (attr.getY(i) > 22) { attr.setY(i, 0); attr.setX(i, (Math.random() - 0.5) * 50); attr.setZ(i, (Math.random() - 0.5) * 50); }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial color="#E8DFD0" size={0.11} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

/* ─── CAMERA PARALLAX ────────────────────────────────────── */
function SceneController({ mouse }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 5, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 12 + mouse.y * 3, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 22 - mouse.y * 4, 0.04);
    camera.lookAt(0, 5, 0);
  });
  return null;
}

/* ─── PULSING POINT LIGHT ────────────────────────────────── */
function PulsLight() {
  const ref = useRef();
  useFrame((s) => { if (ref.current) ref.current.intensity = 1.0 + Math.sin(s.clock.getElapsedTime() * 1.5) * 0.5; });
  return <pointLight ref={ref} color="#CFB53B" intensity={1.0} distance={28} position={[0, 6, 0]} castShadow />;
}

/* ─── WEBGL CHECK ────────────────────────────────────────── */
function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch { return false; }
}

/* ─── MAIN EXPORT ────────────────────────────────────────── */
export default function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setWebgl(isWebGLAvailable());
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    const onMove = (e) => setMouse({ x: (e.clientX / window.innerWidth) * 2 - 1, y: -((e.clientY / window.innerHeight) * 2 - 1) });
    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('resize', onResize); window.removeEventListener('mousemove', onMove); };
  }, []);

  const buildings = useMemo(() => {
    const types = ['residential', 'tower', 'office', 'construction'];
    const grid = [-16, -10, -5, 0, 5, 10, 16];
    const data = [];
    let id = 0;
    grid.forEach((x) => {
      grid.forEach((z) => {
        if (Math.abs(x) < 4 && Math.abs(z) < 4) return;
        if (Math.random() > 0.62) return;
        const w = 2.5 + Math.random() * 2;
        const d = 2.5 + Math.random() * 2;
        const h = 6 + Math.random() * 16;
        const type = types[Math.floor(Math.random() * types.length)];
        data.push({
          id: id++,
          position: [x + (Math.random() - 0.5) * 2, h / 2, z + (Math.random() - 0.5) * 2],
          dimensions: { w, h, d },
          delay: Math.random() * 1800,
          type,
        });
      });
    });
    return data;
  }, []);

  const noise = getNoiseTexture();

  if (!webgl) {
    return (
      <div className="absolute inset-0 w-full h-full bg-charcoal" style={{
        backgroundImage: `linear-gradient(to bottom, rgba(74,78,81,0.8), rgba(74,78,81,0.97)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full" style={{ background: 'linear-gradient(to bottom, #A1C6EA 0%, #E8F1F5 100%)' }}>
      <Canvas shadows gl={{ antialias: true, powerPreference: 'high-performance' }} dpr={[1, Math.min(window.devicePixelRatio, 2)]} camera={{ position: [0, 12, 22], fov: 48 }}>
        <fog attach="fog" args={['#C0E0F8', 20, 60]} />
        <ambientLight color="#B0DCF8" intensity={0.7} />
        <hemisphereLight skyColor="#CEE9FC" groundColor="#A9A18D" intensity={0.6} />
        <directionalLight
          color="#FFFDF0"
          intensity={3.2}
          position={[25, 40, 15]}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={90}
          shadow-camera-left={-30}
          shadow-camera-right={30}
          shadow-camera-top={30}
          shadow-camera-bottom={-30}
          shadow-bias={-0.0003}
        />
        <directionalLight color="#90C5EC" intensity={0.9} position={[-20, 15, -20]} />
        <PulsLight />

        {/* Ground plane with subtle concrete texture */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[120, 120]} />
          <meshStandardMaterial color="#BAB2A0" bumpMap={noise} bumpScale={0.015} roughness={0.95} />
        </mesh>
        
        {/* Main Road North-South */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
          <planeGeometry args={[3.2, 120]} />
          <meshStandardMaterial color="#2C2F33" bumpMap={noise} bumpScale={0.01} roughness={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.04, 0.003, 0]}>
          <planeGeometry args={[0.04, 120]} />
          <meshBasicMaterial color="#E8A938" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.04, 0.003, 0]}>
          <planeGeometry args={[0.04, 120]} />
          <meshBasicMaterial color="#E8A938" />
        </mesh>

        {/* Cross Road East-West */}
        <mesh rotation={[-Math.PI / 2, Math.PI / 2, 0]} position={[0, 0.002, 0]} receiveShadow>
          <planeGeometry args={[3.2, 120]} />
          <meshStandardMaterial color="#2C2F33" bumpMap={noise} bumpScale={0.01} roughness={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, Math.PI / 2, 0]} position={[0, 0.003, -0.04]}>
          <planeGeometry args={[0.04, 120]} />
          <meshBasicMaterial color="#E8A938" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, Math.PI / 2, 0]} position={[0, 0.003, 0.04]}>
          <planeGeometry args={[0.04, 120]} />
          <meshBasicMaterial color="#E8A938" />
        </mesh>

                {/* Add central construction building and crane positioned nearby */}
        <UnderConstruction h={12} w={6} d={6} />
        <Crane position={[2, 0, 2]} />

        {/* Crosswalks at the intersection */}
        <Crosswalk position={[-1.5, 0.001, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Crosswalk position={[1.5, 0.001, 0]} rotation={[0, Math.PI / 2, 0]} />
        <Crosswalk position={[0, 0.001, -1.5]} rotation={[0, 0, 0]} />
        <Crosswalk position={[0, 0.001, 1.5]} rotation={[0, 0, 0]} />

        {/* Trees along sidewalks */}
        {Array.from({ length: 6 }).map((_, i) => (
          <Tree key={`tree-ns-${i}`} position={[-0.9, 0, -30 + i * 10]} scale={0.8} />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <Tree key={`tree-ew-${i}`} position={[-30 + i * 10, 0, -0.9]} scale={0.8} />
        ))}

        {/* Animated traffic cars */}
        <Car color="#FF5733" direction={1} road="ns" />
        <Car color="#4287f5" direction={-1} road="ns" />
        <Car color="#3CB371" direction={1} road="ew" />
        <Car color="#FFD700" direction={-1} road="ew" />

        {/* Existing dynamic elements */}
        {buildings.map((b) => (
          <Building key={b.id} position={b.position} dimensions={b.dimensions} delay={b.delay} type={b.type} />
        ))}

        <Crane position={[0, 0, 0]} />
        <Particles count={isMobile ? 120 : 420} />
        <SceneController mouse={mouse} />
      </Canvas>
    </div>
  );
}
