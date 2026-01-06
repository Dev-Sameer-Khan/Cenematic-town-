import { Environment } from "@react-three/drei";
import { MedievalFantasyBook } from "./MedievalFantasyBook";
import { editable as e } from "@theatre/r3f";
import { Autofocus, EffectComposer } from "@react-three/postprocessing";
import { useRef } from "react";
import { Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";

export const Experience = () => {
  // const focus = useRef(new Vector3(0,0,0));

  // const focusTarget = useRef();

  // useFrame(() => {
  //   if (focusTarget.current) {
  //     focus.current.copy(focusTarget.current.position);
  //   }
  // });
  

  return (
    <>
      <e.directionalLight
        theatreKey="Light"
        position={[3, 3, 3]}
        intensity={0.2}
        castShadow
        shadow-bias={-0.001}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {/* <e.mesh theatreKey="focusTarget" ref={focusTarget} visible="editor">
        <sphereGeometry args={[0.01, 8, 8]} />
        <meshBasicMaterial color="red" wireframe />
      </e.mesh> */}
      <e.group theatreKey="Model">
        <MedievalFantasyBook scale={0.1} envMapIntensity={0.3} />
      </e.group>
      <Environment preset="dawn" background blur={4} />
      {/* <EffectComposer disableNormalPass multisampling={0}>
        <Autofocus
          smoothTime={0.1}
          debug={0.04}
          focusRange={0.002}
          bokehScale={8}
          target={focus.current}
        />
      </EffectComposer> */}
    </>
  );
};
