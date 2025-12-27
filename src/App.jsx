import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stats } from '@react-three/drei';

function Box(props) {
  // useRef เพื่อเข้าถึง Mesh (วัตถุ) โดยตรง เพื่อใช้ในการทำ Animation
  const meshRef = useRef();

  // State สำหรับเก็บสถานะ Hover และ Click
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);

  // useFrame ทำงานคล้าย Game Loop (รันทุกๆ เฟรม ประมาณ 60fps)
  useFrame((state, delta) => {
    // สั่งให้หมุนแกน X ตลอดเวลา
    meshRef.current.rotation.x += delta;
  });

  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1} // ถ้าคลิกให้ขยายใหญ่ขึ้น
      onClick={() => setActive(!active)}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      {/* Geometry: รูปทรงสี่เหลี่ยม */}
      <boxGeometry args={[1, 1, 1]} />
      {/* Material: ผิววัตถุ เปลี่ยนสีเมื่อ Hover */}
      <meshStandardMaterial color={hovered ? 'hotpink' : 'orange'} />
    </mesh>
  );
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        
        {/* แสงสว่างแบบทั่วทิศทาง */}
        <ambientLight intensity={0.5} />
        
        {/* แสงแบบมีทิศทาง (เหมือนดวงอาทิตย์) */}
        <pointLight position={[10, 10, 10]} />

        {/* เรียกใช้ Component Box ที่เราสร้างไว้ */}
        <Box position={[-1.2, 0, 0]} />
        <Box position={[1.2, 0, 0]} />

        {/* Helpers จาก Drei: ตัวช่วยหมุนกล้องด้วยเมาส์ */}
        <OrbitControls />
        
        {/* Helpers จาก Drei: แสดง FPS */}
        <Stats />
        
      </Canvas>
    </div>
  )
}

export default App
