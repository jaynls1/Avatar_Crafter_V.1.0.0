import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import { useLocation } from "wouter";
import OfficeWallArt from "../../components/OfficeWallArt";

const ROOM = 13;
const HEIGHT = 4.2;

function LegionRoom() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM, ROOM]} />
        <meshStandardMaterial color="#171b21" roughness={0.82} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, 0]}>
        <planeGeometry args={[ROOM, ROOM]} />
        <meshStandardMaterial color="#202630" roughness={0.9} />
      </mesh>
      <mesh position={[0, HEIGHT / 2, -ROOM / 2]}>
        <planeGeometry args={[ROOM, HEIGHT]} />
        <meshStandardMaterial color="#252d37" roughness={0.85} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-ROOM / 2, HEIGHT / 2, 0]}>
        <planeGeometry args={[ROOM, HEIGHT]} />
        <meshStandardMaterial color="#1d242d" roughness={0.86} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[ROOM / 2, HEIGHT / 2, 0]}>
        <planeGeometry args={[ROOM, HEIGHT]} />
        <meshStandardMaterial color="#1d242d" roughness={0.86} />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[i * 1.8 - 5.4, 0.008, 0]}>
          <planeGeometry args={[0.025, ROOM]} />
          <meshStandardMaterial color="#39434f" metalness={0.35} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function EvidenceWall() {
  const panels = [
    { x: -3.25, title: "POLICY", detail: "Clear rules · Clear ownership" },
    { x: 0, title: "COMPLIANCE", detail: "Review · Evidence · Accountability" },
    { x: 3.25, title: "QUALITY", detail: "Test · Verify · Improve" },
  ];
  return (
    <group position={[0, 0, -6.42]}>
      {panels.map((panel) => (
        <group key={panel.title} position={[panel.x, 2.25, 0]}>
          <mesh position={[0, 0, -0.04]}>
            <boxGeometry args={[2.75, 1.65, 0.12]} />
            <meshStandardMaterial color="#11161c" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[2.58, 1.48]} />
            <meshStandardMaterial color="#29323d" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.62, 0.045]}>
            <boxGeometry args={[2.35, 0.025, 0.015]} />
            <meshStandardMaterial color="#d69a42" emissive="#d69a42" emissiveIntensity={0.35} />
          </mesh>
          <Text position={[0, 0.3, 0.06]} fontSize={0.19} color="#e7edf4" anchorX="center" letterSpacing={0.12}>
            {panel.title}
          </Text>
          <Text position={[0, -0.18, 0.06]} fontSize={0.085} color="#aeb9c6" anchorX="center" maxWidth={2.35} textAlign="center">
            {panel.detail}
          </Text>
        </group>
      ))}
    </group>
  );
}

function ReviewTable() {
  return (
    <group position={[0, 0, -0.2]}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[4.8, 0.16, 2.1]} />
        <meshStandardMaterial color="#39434f" metalness={0.45} roughness={0.32} />
      </mesh>
      {[-2, 2].map((x) => [-0.78, 0.78].map((z) => (
        <mesh key={`${x}-${z}`} position={[x, 0.43, z]} castShadow>
          <boxGeometry args={[0.12, 0.9, 0.12]} />
          <meshStandardMaterial color="#9aa5b1" metalness={0.7} roughness={0.3} />
        </mesh>
      )))}
      <mesh position={[0, 0.995, 0]}>
        <boxGeometry args={[1.35, 0.025, 0.82]} />
        <meshStandardMaterial color="#111820" metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <boxGeometry args={[1.15, 0.012, 0.62]} />
        <meshStandardMaterial color="#d69a42" emissive="#d69a42" emissiveIntensity={0.22} />
      </mesh>
    </group>
  );
}

function ArchiveShelves() {
  return (
    <group position={[-5.45, 0, -2.6]}>
      {[0, 1, 2].map((level) => (
        <group key={level} position={[0, 0.65 + level * 0.95, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.18, 0.07, 3.2]} />
            <meshStandardMaterial color="#7b8794" metalness={0.6} roughness={0.4} />
          </mesh>
          {Array.from({ length: 6 }, (_, i) => (
            <mesh key={i} position={[0.12, 0.25, -1.3 + i * 0.5]}>
              <boxGeometry args={[0.28, 0.42 + (i % 2) * 0.12, 0.38]} />
              <meshStandardMaterial color={i % 3 === 0 ? "#b87935" : "#465463"} roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 1.55, -1.62]}>
        <boxGeometry args={[0.28, 3.2, 0.12]} />
        <meshStandardMaterial color="#7b8794" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.55, 1.62]}>
        <boxGeometry args={[0.28, 3.2, 0.12]} />
        <meshStandardMaterial color="#7b8794" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function LegionOffice() {
  const [, navigate] = useLocation();
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#10151c" }}>
      <Canvas shadows camera={{ position: [0, 2.8, 7.2], fov: 58, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: false }}>
        <Suspense fallback={null}>
          <OfficeWallArt officeSlug="legion" />
          <ambientLight intensity={0.55} color="#cbd5e1" />
          <directionalLight position={[3, 7, 4]} intensity={1.1} color="#f4e6c8" castShadow />
          <pointLight position={[0, 3, -4]} intensity={7} distance={12} color="#d69a42" />
          <LegionRoom />
          <EvidenceWall />
          <ReviewTable />
          <ArchiveShelves />
          <Text position={[0, 3.55, -6.38]} fontSize={0.32} color="#d69a42" anchorX="center" letterSpacing={0.22}>LEGION</Text>
          <Text position={[0, 3.13, -6.38]} fontSize={0.13} color="#b6c0cc" anchorX="center">Policy · Governance · Quality</Text>
          <OrbitControls target={[0, 1.45, -1]} minDistance={2.5} maxDistance={10} minPolarAngle={0.12} maxPolarAngle={Math.PI / 2.05} enablePan={false} enableDamping dampingFactor={0.07} />
        </Suspense>
      </Canvas>
      <div style={{ position: "fixed", top: 14, left: 20, zIndex: 20, display: "flex", gap: 8 }}>
        <button onClick={() => navigate("/hallway/right")} style={{ padding: "9px 18px", borderRadius: 8, border: "1px solid rgba(148,163,184,0.4)", background: "rgba(148,163,184,0.1)", color: "#cbd5e1", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>← Wing B</button>
        <button onClick={() => navigate("/")} style={{ padding: "9px 18px", borderRadius: 8, border: "1px solid rgba(214,154,66,0.35)", background: "rgba(214,154,66,0.08)", color: "#e6b86b", cursor: "pointer", fontSize: 12 }}>Lobby</button>
      </div>
      <div style={{ position: "fixed", top: 14, right: 20, zIndex: 20 }}>
        <div style={{ color: "#d6a24f", fontSize: 12, letterSpacing: "2px" }}>LEGION · Governance</div>
      </div>
    </div>
  );
}
