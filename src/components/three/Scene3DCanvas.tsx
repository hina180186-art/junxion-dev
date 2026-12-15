import { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';

interface Scene3DCanvasProps {
  children: ReactNode;
  active: boolean;
  cameraPosition: [number, number, number];
  fov: number;
  minHeight: number;
  onReady?: () => void;
}

export default function Scene3DCanvas({
  children,
  active,
  cameraPosition,
  fov,
  minHeight,
  onReady,
}: Scene3DCanvasProps) {
  return (
    <div style={{ height: `${minHeight}px` }} className="w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'demand'}
        camera={{ position: cameraPosition, fov }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => {
          onReady?.();
        }}
      >
        <ambientLight intensity={0.85} color="#FAF8F3" />
        <directionalLight position={[4, 6, 5]} intensity={1.35} color="#FFFFFF" />
        <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#D4B996" />
        <pointLight position={[2.2, -1.5, 3]} intensity={0.5} color="#B54D28" />
        {children}
      </Canvas>
    </div>
  );
}
