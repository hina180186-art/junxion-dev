import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Ivory page background
    ctx.fillStyle = '#FAF8F3';
    ctx.fillRect(0, 0, 960, 600);

    // Top bar
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 960, 62);
    ctx.fillStyle = '#E6E0D4';
    ctx.fillRect(0, 62, 960, 2);

    // Browser dots
    ['#E6E0D4', '#E6E0D4', '#C81E1E'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(34 + idx * 20, 31, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#66615A';
    ctx.font = '500 18px monospace';
    ctx.fillText('steelkhata.sample // dashboard', 118, 37);

    // "Sample data" pill
    ctx.fillStyle = '#F2EDE2';
    ctx.fillRect(760, 16, 164, 30);
    ctx.strokeStyle = '#E6E0D4';
    ctx.strokeRect(760, 16, 164, 30);
    ctx.fillStyle = '#66615A';
    ctx.font = '600 15px monospace';
    ctx.fillText('SAMPLE DATA', 788, 36);

    // Left sidebar
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(28, 86, 210, 486);
    ctx.strokeStyle = '#E6E0D4';
    ctx.strokeRect(28, 86, 210, 486);

    ctx.fillStyle = '#161513';
    ctx.font = '700 20px sans-serif';
    ctx.fillText('SteelKhata AI', 48, 124);

    ['Ledger Overview', 'Branch Yards', 'Cash & Credit', 'SKU Lookup'].forEach((item, i) => {
      if (i === 0) {
        ctx.fillStyle = '#F2EDE2';
        ctx.fillRect(42, 146, 182, 40);
      }
      ctx.fillStyle = i === 0 ? '#161513' : '#66615A';
      ctx.font = i === 0 ? '600 16px monospace' : '400 15px monospace';
      ctx.fillText(item, 54, 171 + i * 48);
    });

    // Metric cards
    const metrics = [
      { label: 'SAMPLE STOCK', value: '420 Units', accent: '#FFFFFF', text: '#161513', sub: '#66615A' },
      { label: 'ACTIVE YARDS', value: 'Branch A / B', accent: '#FFFFFF', text: '#161513', sub: '#66615A' },
      { label: 'RECONCILIATION', value: 'Auto Sync', accent: '#123C2D', text: '#FAF8F3', sub: '#D4B996' },
    ];
    metrics.forEach((m, i) => {
      const x = 262 + i * 228;
      ctx.fillStyle = m.accent;
      ctx.fillRect(x, 86, 212, 102);
      ctx.strokeStyle = '#E6E0D4';
      ctx.strokeRect(x, 86, 212, 102);
      ctx.fillStyle = m.sub;
      ctx.font = '500 13px monospace';
      ctx.fillText(m.label, x + 18, 118);
      ctx.fillStyle = m.text;
      ctx.font = '700 24px sans-serif';
      ctx.fillText(m.value, x + 18, 158);
    });

    // Chart area card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(262, 208, 668, 224);
    ctx.strokeStyle = '#E6E0D4';
    ctx.strokeRect(262, 208, 668, 224);
    ctx.fillStyle = '#66615A';
    ctx.font = '500 14px monospace';
    ctx.fillText('BRANCH LEDGER FLOW (SAMPLE DATA)', 286, 240);

    // Trend curve
    ctx.beginPath();
    ctx.moveTo(286, 396);
    ctx.bezierCurveTo(390, 348, 480, 366, 580, 310);
    ctx.bezierCurveTo(680, 256, 780, 304, 902, 260);
    ctx.strokeStyle = '#123C2D';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Accent point
    ctx.fillStyle = '#B54D28';
    ctx.beginPath();
    ctx.arc(580, 310, 8, 0, Math.PI * 2);
    ctx.fill();

    // Bottom rows
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(262, 452, 668, 120);
    ctx.strokeStyle = '#E6E0D4';
    ctx.strokeRect(262, 452, 668, 120);
    ctx.fillStyle = '#161513';
    ctx.font = '600 16px sans-serif';
    ctx.fillText('Sample SKU #104 · Branch A', 286, 494);
    ctx.fillText('Sample SKU #208 · Branch B', 286, 544);
    ctx.fillStyle = '#9A3F1F';
    ctx.font = '600 15px monospace';
    ctx.fillText('Cash Entry', 804, 494);
    ctx.fillText('Credit Ledger', 782, 544);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createPhoneScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 460;
  canvas.height = 880;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FAF8F3';
    ctx.fillRect(0, 0, 460, 880);

    // Header bar
    ctx.fillStyle = '#0B0F0D';
    ctx.fillRect(0, 0, 460, 118);
    ctx.fillStyle = '#D4B996';
    ctx.font = '500 18px monospace';
    ctx.fillText('WHATSAPP AUTOMATION · SAMPLE DATA', 28, 48);
    ctx.fillStyle = '#FAF8F3';
    ctx.font = '700 28px sans-serif';
    ctx.fillText('Client Inquiry Flow', 28, 92);

    // Incoming bubble
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(28, 162, 340, 122);
    ctx.strokeStyle = '#E6E0D4';
    ctx.strokeRect(28, 162, 340, 122);
    ctx.fillStyle = '#161513';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('Hi, we need a clinic website', 48, 212);
    ctx.fillText('with WhatsApp booking.', 48, 248);

    // Outgoing automated bubble
    ctx.fillStyle = '#123C2D';
    ctx.fillRect(92, 320, 340, 146);
    ctx.fillStyle = '#FAF8F3';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('Scope mapped cleanly.', 114, 372);
    ctx.fillText('Pick a 30-min call slot:', 114, 408);
    ctx.fillStyle = '#D4B996';
    ctx.font = '600 18px monospace';
    ctx.fillText('Tue 4:00 PM · Confirmed', 114, 444);

    // CTA Pill
    ctx.fillStyle = '#B54D28';
    ctx.fillRect(28, 720, 404, 84);
    ctx.fillStyle = '#FAF8F3';
    ctx.font = '700 24px sans-serif';
    ctx.fillText('Open Brief Summary ->', 86, 770);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Code-built 3D laptop and mobile phone object with generated "Sample data" screens,
 * slow ~0.15 rad/s idle rotation/float, and gentle mouse parallax.
 */
export function DeviceStack3D() {
  const groupRef = useRef<THREE.Group>(null);
  const clockAngleRef = useRef(0);

  const laptopTex = useMemo(() => createLaptopScreenTexture(), []);
  const phoneTex = useMemo(() => createPhoneScreenTexture(), []);

  useEffect(() => {
    return () => {
      laptopTex.dispose();
      phoneTex.dispose();
    };
  }, [laptopTex, phoneTex]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    clockAngleRef.current += delta * 0.15;
    const idleYaw = Math.sin(clockAngleRef.current) * 0.16;
    const idleFloatY = Math.sin(clockAngleRef.current * 2.2) * 0.05;

    const targetRotY = idleYaw + state.pointer.x * 0.14;
    const targetRotX = 0.08 - state.pointer.y * 0.08;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.06);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.06);
    group.position.y = THREE.MathUtils.lerp(group.position.y, idleFloatY, 0.08);
  });

  return (
    <group ref={groupRef} position={[-0.1, 0.06, 0]} scale={0.86} rotation={[0.08, -0.14, 0]}>
      {/* Laptop Screen Lid */}
      <group position={[-0.28, 0.34, -0.22]}>
        <RoundedBox args={[3.35, 2.12, 0.09]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#161513" roughness={0.35} metalness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[3.14, 1.94]} />
          <meshBasicMaterial map={laptopTex} />
        </mesh>
      </group>

      {/* Laptop Keyboard Deck */}
      <group position={[-0.28, -0.78, 0.48]} rotation={[-1.32, 0, 0]}>
        <RoundedBox args={[3.42, 2.02, 0.07]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#252320" roughness={0.42} metalness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0.18, 0.038]}>
          <planeGeometry args={[2.8, 0.96]} />
          <meshStandardMaterial color="#161513" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.56, 0.038]}>
          <planeGeometry args={[0.92, 0.44]} />
          <meshStandardMaterial color="#35312D" roughness={0.5} />
        </mesh>
      </group>

      {/* Overlapping Mobile Phone Frame positioned clear of laptop deck */}
      <group position={[1.76, -0.16, 1.04]} rotation={[-0.04, -0.24, 0.02]}>
        <RoundedBox args={[0.98, 1.88, 0.09]} radius={0.09} smoothness={4}>
          <meshStandardMaterial color="#0B0F0D" roughness={0.28} metalness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[0.88, 1.72]} />
          <meshBasicMaterial map={phoneTex} />
        </mesh>
      </group>
    </group>
  );
}
