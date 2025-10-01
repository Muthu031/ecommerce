// import { Suspense, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Stars, Html, useTexture } from "@react-three/drei";
// import * as THREE from "three";

// function GlobeMesh() {
//   const earthRef = useRef<THREE.Mesh>(null!);
//   const cloudRef = useRef<THREE.Mesh>(null!);
//   const atmosphereRef = useRef<THREE.Mesh>(null!);

//   const [dayMap, normalMap, specularMap, cloudsMap, nightMap] = useTexture([
//     "/textures/earth/2k_earth_daymap.jpg",
//     "/textures/earth/2k_earth_normal_map.png",
//     "/textures/earth/2k_earth_specular_map.png",
//     "/textures/earth/2k_earth_clouds.jpg",
//     "/textures/earth/2k_earth_nightmap.jpg",
//   ]);

//   useFrame((_, delta) => {
//     earthRef.current.rotation.y += delta * 0.05;
//     cloudRef.current.rotation.y += delta * 0.06;
//     atmosphereRef.current.rotation.y += delta * 0.03; // slow glow rotation
//   });

//   return (
//     <group>
//       {/* Earth with day/night and city lights */}
//       <mesh ref={earthRef}>
//         <sphereGeometry args={[1, 64, 64]} />
//         <meshPhongMaterial
//           map={dayMap}
//           normalMap={normalMap}
//           specularMap={specularMap}
//           specular={new THREE.Color("grey")}
//           shininess={15}
//           emissiveMap={nightMap}
//           emissiveIntensity={0.5}
//           emissive={new THREE.Color("white")}
//         />
//       </mesh>

//       {/* Clouds */}
//       <mesh ref={cloudRef}>
//         <sphereGeometry args={[1.01, 64, 64]} />
//         <meshPhongMaterial
//           map={cloudsMap}
//           transparent
//           opacity={0.4}
//           depthWrite={false}
//           side={THREE.DoubleSide}
//         />
//       </mesh>

//       {/* Atmosphere glow */}
//       <mesh ref={atmosphereRef}>
//         <sphereGeometry args={[1.05, 64, 64]} />
//         <meshBasicMaterial
//           color="#0a86ff"
//           transparent
//           opacity={0.2}
//           side={THREE.BackSide}
//           blending={THREE.AdditiveBlending}
//         />
//       </mesh>

//       {/* Dynamic city lights points */}
//       {Array.from({ length: 200 }).map((_, i) => {
//         const lat = (Math.random() - 0.5) * Math.PI; // -90 to 90 deg
//         const lon = (Math.random() - 0.5) * 2 * Math.PI; // -180 to 180 deg
//         const radius = 1.02;
//         const x = radius * Math.cos(lat) * Math.cos(lon);
//         const y = radius * Math.sin(lat);
//         const z = radius * Math.cos(lat) * Math.sin(lon);
//         return (
//           <mesh key={i} position={[x, y, z]}>
//             <sphereGeometry args={[0.005, 4, 4]} />
//             <meshBasicMaterial color="#ffcc00" />
//           </mesh>
//         );
//       })}
//     </group>
//   );
// }

// export default function GlobeScene() {
//   return (
//     <div
//       style={{
//         width: "100%",
//         height: "90vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "black",
//       }}
//     >
//       <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
//         <ambientLight intensity={0.3} />
//         <directionalLight position={[5, 2, 5]} intensity={1.2} color={"#ffffff"} />
//         <pointLight position={[-5, -3, -5]} intensity={0.5} color={"#3399ff"} />

//         <Suspense fallback={<Html center>🌍 Loading Globe...</Html>}>
//           <GlobeMesh />
//           <Stars radius={150} depth={60} count={8000} factor={4} saturation={0} fade />
//         </Suspense>

//         <OrbitControls enablePan={false} enableZoom={true} autoRotate autoRotateSpeed={0.2} />
//       </Canvas>
//     </div>
//   );
// }

// without the background 
// import { Suspense, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Html, useTexture } from "@react-three/drei";
// import * as THREE from "three";

// function GlobeMesh() {
//   const earthRef = useRef<THREE.Mesh>(null!);
//   const cloudRef = useRef<THREE.Mesh>(null!);
//   const atmosphereRef = useRef<THREE.Mesh>(null!);

//   const [dayMap, normalMap, specularMap, cloudsMap, nightMap] = useTexture([
//     "/textures/earth/2k_earth_daymap.jpg",
//     "/textures/earth/2k_earth_normal_map.png",
//     "/textures/earth/2k_earth_specular_map.png",
//     "/textures/earth/2k_earth_clouds.jpg",
//     "/textures/earth/2k_earth_nightmap.jpg",
//   ]);

//   useFrame((_, delta) => {
//     earthRef.current.rotation.y += delta * 0.05;
//     cloudRef.current.rotation.y += delta * 0.06;
//     atmosphereRef.current.rotation.y += delta * 0.03;
//   });

//   return (
//     <group>
//       {/* Earth with day/night and city lights */}
//       <mesh ref={earthRef}>
//         <sphereGeometry args={[1, 64, 64]} />
//         <meshPhongMaterial
//           map={dayMap}
//           normalMap={normalMap}
//           specularMap={specularMap}
//           specular={new THREE.Color("grey")}
//           shininess={15}
//           emissiveMap={nightMap}
//           emissiveIntensity={0.5}
//           emissive={new THREE.Color("white")}
//         />
//       </mesh>

//       {/* Clouds */}
//       <mesh ref={cloudRef}>
//         <sphereGeometry args={[1.01, 64, 64]} />
//         <meshPhongMaterial
//           map={cloudsMap}
//           transparent
//           opacity={0.4}
//           depthWrite={false}
//           side={THREE.DoubleSide}
//         />
//       </mesh>

//       {/* Atmosphere glow */}
//       <mesh ref={atmosphereRef}>
//         <sphereGeometry args={[1.05, 64, 64]} />
//         <meshBasicMaterial
//           color="#0a86ff"
//           transparent
//           opacity={0.2}
//           side={THREE.BackSide}
//           blending={THREE.AdditiveBlending}
//         />
//       </mesh>

//       {/* Dynamic city lights points */}
//       {Array.from({ length: 200 }).map((_, i) => {
//         const lat = (Math.random() - 0.5) * Math.PI;
//         const lon = (Math.random() - 0.5) * 2 * Math.PI;
//         const radius = 1.02;
//         const x = radius * Math.cos(lat) * Math.cos(lon);
//         const y = radius * Math.sin(lat);
//         const z = radius * Math.cos(lat) * Math.sin(lon);
//         return (
//           <mesh key={i} position={[x, y, z]}>
//             <sphereGeometry args={[0.005, 4, 4]} />
//             <meshBasicMaterial color="#ffcc00" />
//           </mesh>
//         );
//       })}
//     </group>
//   );
// }

// export default function GlobeScene() {
//   return (
//     <div
//       style={{
//         width: "100%",
//         height: "90vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "transparent", // <- transparent background
//       }}
//     >
//       <Canvas
//         camera={{ position: [0, 0, 3], fov: 45 }}
//         style={{ background: "transparent" }}
//       >
//         <ambientLight intensity={0.3} />
//         <directionalLight position={[5, 2, 5]} intensity={1.2} color={"#ffffff"} />
//         <pointLight position={[-5, -3, -5]} intensity={0.5} color={"#3399ff"} />

//         <Suspense fallback={<Html center>🌍 Loading Globe...</Html>}>
//           <GlobeMesh />
//         </Suspense>

//         <OrbitControls enablePan={false} enableZoom={true} autoRotate autoRotateSpeed={0.2} />
//       </Canvas>
//     </div>
//   );
// }


// src/components/GlobeSceneResponsive.tsx
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { geoContains } from "d3-geo";

/* ---------- Helpers ---------- */
type GeoJSONFeature = any;

function lonLatToCartesian(lon: number, lat: number, radius = 1) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

function ringToPositions(ring: number[][], radius = 1.003) {
  const arr: number[] = [];
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const v = lonLatToCartesian(lon, lat, radius);
    arr.push(v.x, v.y, v.z);
  }
  if (ring.length > 0) {
    const [lon0, lat0] = ring[0];
    const v0 = lonLatToCartesian(lon0, lat0, radius);
    arr.push(v0.x, v0.y, v0.z);
  }
  return new Float32Array(arr);
}

function featureBBox(feature: GeoJSONFeature) {
  let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
  const geom = feature.geometry;
  const polys = geom.type === "MultiPolygon" ? geom.coordinates : [geom.coordinates];
  for (const poly of polys) {
    for (const ring of poly) {
      for (const [lon, lat] of ring) {
        if (lon < minLon) minLon = lon;
        if (lat < minLat) minLat = lat;
        if (lon > maxLon) maxLon = lon;
        if (lat > maxLat) maxLat = lat;
      }
    }
  }
  return { minLon, minLat, maxLon, maxLat };
}

/* ---------- HighlightLines ---------- */
function HighlightLines({ feature }: { feature: GeoJSONFeature | null }) {
  if (!feature) return null;
  const geom = feature.geometry;
  const polygons: number[][][][] = geom.type === "MultiPolygon" ? geom.coordinates : [geom.coordinates];

  return (
    <group renderOrder={999}>
      {polygons.map((poly, pIdx) =>
        poly.map((ring: number[][], rIdx: number) => {
          const positions = ringToPositions(ring);
          const key = `poly-${pIdx}-ring-${rIdx}`;
          return (
            <line key={key}>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
              </bufferGeometry>
              <lineBasicMaterial attach="material" color="#ffd166" linewidth={2} toneMapped={false} />
            </line>
          );
        })
      )}
    </group>
  );
}

/* ---------- GlobeInner (core) ---------- */
function GlobeInner({
  geojsonPath = "/geojson/world-countries.geojson",
  setHover,
  autoRotate = true,
  sphereDetail = 64,
}: {
  geojsonPath?: string;
  setHover: (v: { name: string; x: number; y: number } | null) => void;
  autoRotate?: boolean;
  sphereDetail?: number;
}) {
  const globeRef = useRef<THREE.Mesh | null>(null);
  const raycaster = useRef(new THREE.Raycaster());
  const mouseN = useRef(new THREE.Vector2());
  const { gl, camera } = useThree();

  const [geoJson, setGeoJson] = useState<any | null>(null);
  const [hoverFeature, setHoverFeature] = useState<GeoJSONFeature | null>(null);

  const [dayMap, normalMap, specularMap, cloudsMap, nightMap] = useTexture([
    "/textures/earth/2k_earth_daymap.jpg",
    "/textures/earth/2k_earth_normal_map.png",
    "/textures/earth/2k_earth_specular_map.png",
    "/textures/earth/2k_earth_clouds.jpg",
    "/textures/earth/2k_earth_nightmap.jpg",
  ]);

  // load geojson
  useEffect(() => {
    let mounted = true;
    fetch(geojsonPath)
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        setGeoJson(data);
      })
      .catch((err) => {
        console.error("Failed to load geojson:", err);
        setGeoJson(null);
      });
    return () => {
      mounted = false;
    };
  }, [geojsonPath]);

  const featureBBoxes = useMemo(() => {
    if (!geoJson) return null;
    return geoJson.features.map((f: GeoJSONFeature) => ({ f, bbox: featureBBox(f) }));
  }, [geoJson]);

  // rotate globe
  useFrame(() => {
    if (globeRef.current && autoRotate) globeRef.current.rotation.y += 0.0016;
  });

  // RAF-throttled processing
  useEffect(() => {
    if (!gl || !camera || !featureBBoxes) return;

    let rafId = 0;
    let pending = false;
    let lastX = 0;
    let lastY = 0;

    const process = (clientX: number, clientY: number) => {
      if (!globeRef.current) {
        setHover(null);
        setHoverFeature(null);
        return;
      }
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((clientY - rect.top) / rect.height) * 2 + 1;
      mouseN.current.set(x, y);
      raycaster.current.setFromCamera(mouseN.current, camera);
      const intersects = raycaster.current.intersectObject(globeRef.current);
      if (intersects.length === 0) {
        setHover(null);
        setHoverFeature(null);
        return;
      }
      const p = intersects[0].point.clone().normalize(); // point on unit sphere
      const lat = Math.asin(p.y) * (180 / Math.PI);
      let lon = Math.atan2(p.z, p.x) * (180 / Math.PI);
      if (lon > 180) lon -= 360;

      // prefilter using bbox
      let found: GeoJSONFeature | null = null;
      for (let i = 0; i < featureBBoxes.length; i++) {
        const { f, bbox } = featureBBoxes[i];
        if (lon < bbox.minLon - 0.5 || lon > bbox.maxLon + 0.5 || lat < bbox.minLat - 0.5 || lat > bbox.maxLat + 0.5) {
          continue;
        }
        try {
          if (geoContains(f, [lon, lat])) {
            found = f;
            break;
          }
        } catch (e) {
          // ignore degenerate geometry
        }
      }

      if (found) {
        setHoverFeature(found);
        setHover({ name: found.properties?.name ?? "Unknown", x: clientX, y: clientY });
      } else {
        setHover(null);
        setHoverFeature(null);
      }
    };

    const schedule = (cx: number, cy: number) => {
      lastX = cx;
      lastY = cy;
      if (!pending) {
        pending = true;
        rafId = requestAnimationFrame(() => {
          pending = false;
          process(lastX, lastY);
        });
      }
    };

    // pointer handler (works for mouse + stylus + pointer-enabled mobile)
    const handlePointer = (ev: PointerEvent) => {
      schedule(ev.clientX, ev.clientY);
    };

    // touch handler (touch events)
    const handleTouch = (ev: TouchEvent) => {
      const t = ev.touches && ev.touches[0] ? ev.touches[0] : ev.changedTouches && ev.changedTouches[0] ? ev.changedTouches[0] : null;
      if (t) schedule(t.clientX, t.clientY);
    };

    gl.domElement.addEventListener("pointermove", handlePointer, { passive: true });
    gl.domElement.addEventListener("touchstart", handleTouch, { passive: true });
    gl.domElement.addEventListener("touchmove", handleTouch, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      gl.domElement.removeEventListener("pointermove", handlePointer);
      gl.domElement.removeEventListener("touchstart", handleTouch);
      gl.domElement.removeEventListener("touchmove", handleTouch);
    };
  }, [gl, camera, featureBBoxes, setHover, autoRotate]);

  return (
    <group>
      {/* Earth */}
      <mesh ref={globeRef} castShadow>
        <sphereGeometry args={[1, sphereDetail, sphereDetail]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          specularMap={specularMap}
          emissiveMap={nightMap}
          emissiveIntensity={0.6}
          shininess={12}
        />
      </mesh>

      {/* Clouds */}
      <mesh>
        <sphereGeometry args={[1.01, sphereDetail, sphereDetail]} />
        <meshPhongMaterial map={cloudsMap} transparent opacity={0.35} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* highlight */}
      <HighlightLines feature={hoverFeature} />
    </group>
  );
}

/* ---------- main responsive wrapper ---------- */
export default function GlobeSceneResponsive({
  geojsonPath = "/geojson/world-countries.geojson",
  autoRotateDesktop = true,
}: {
  geojsonPath?: string;
  autoRotateDesktop?: boolean;
}) {
  const [hoverInfo, setHoverInfo] = useState<{ name: string; x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() => typeof window !== "undefined" && window.innerWidth < 800);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 800);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const sphereDetail = isMobile ? 32 : 64;
  const autoRotate = isMobile ? false : autoRotateDesktop;

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%", height: "100vh" }}>
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }} style={{ background: "transparent" }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} />
        <Suspense fallback={<Html center>Loading globe…</Html>}>
          <GlobeInner geojsonPath={geojsonPath} setHover={setHoverInfo} autoRotate={autoRotate} sphereDetail={sphereDetail} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={true} autoRotate={autoRotate} autoRotateSpeed={0.15} />
      </Canvas>

      {hoverInfo && (
        <div
          style={{
            position: "absolute",
            left: hoverInfo.x - (containerRef.current?.getBoundingClientRect().left ?? 0) + 12,
            top: hoverInfo.y - (containerRef.current?.getBoundingClientRect().top ?? 0) + 12,
            background: "rgba(0,0,0,0.75)",
            color: "white",
            padding: "6px 10px",
            borderRadius: 6,
            fontSize: 13,
            pointerEvents: "none",
            transform: "translate(-50%, -50%)",
            whiteSpace: "nowrap",
            zIndex: 99,
          }}
        >
          {hoverInfo.name}
        </div>
      )}
    </div>
  );
}
