"use client";
import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";

const FileModel = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    if (model.name === "Interactive Developer") {
      scene.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.name === "Object_5") {
            child.material = new THREE.MeshStandardMaterial({ color: "white" });
          }
        }
      });
    }
  }, [scene, model.name]);

  return (
    <group scale={model.scale} rotation={model.rotation}>
      <primitive object={scene.scene} />
    </group>
  );
};

// Exact official PyTorch icon geometry: the simple-icons path data,
// extruded into 3D. No approximation.
const PYTORCH_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226 1.327 1.327 0 0015.573 3.9z"/></svg>';

let pytorchGeos = null;
const getPyTorchGeos = () => {
  if (pytorchGeos) return pytorchGeos;
  const data = new SVGLoader().parse(PYTORCH_SVG);
  const geos = [];
  data.paths.forEach((path) => {
    // noHoles: ring band + dot stay two separate solids (the dot subpath
    // must NOT be cut out as a hole)
    path.toShapes(true, true).forEach((shape) => {
      geos.push(
        new THREE.ExtrudeGeometry(shape, {
          depth: 3.4,
          bevelEnabled: true,
          bevelThickness: 0.5,
          bevelSize: 0.42,
          bevelSegments: 4,
          curveSegments: 48,
        })
      );
    });
  });
  // center the mark on all axes
  const box = new THREE.Box3();
  geos.forEach((g) => box.expandByObject(new THREE.Mesh(g)));
  const center = box.getCenter(new THREE.Vector3());
  geos.forEach((g) => g.translate(-center.x, -center.y, -center.z));
  pytorchGeos = geos;
  return geos;
};

const PyTorchModel = () => {
  const geos = useMemo(getPyTorchGeos, []);
  return (
    // negative Y scale flips SVG's y-down space upright;
    // three.js corrects winding for mirrored matrices automatically
    <group scale={[0.11, -0.11, 0.11]}>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshPhysicalMaterial
            color="#EE4C2C"
            metalness={0.25}
            roughness={0.28}
            clearcoat={0.7}
            clearcoatRoughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
};

const TechIconCardExperience = ({ model }) => {
  return (
    <Canvas>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <spotLight
        position={[10, 15, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
      />
      <Environment preset="city" />

      {/*
        The Float component from @react-three/drei is used to
        create a simple animation of the model floating in space.
        The rotationIntensity and floatIntensity props control the
        speed of the rotation and float animations respectively.
      */}
      <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
        {model.custom === "pytorch" ? (
          <PyTorchModel />
        ) : (
          <FileModel model={model} />
        )}
      </Float>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
};

export default TechIconCardExperience;

