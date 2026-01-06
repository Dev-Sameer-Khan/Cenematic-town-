import { SoftShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { UI } from "./UI";
import { Experience } from "./components/Experience";
import { PerspectiveCamera, SheetProvider, editable as e } from "@theatre/r3f";
import { getProject } from "@theatre/core";
import studio from "@theatre/studio";
import extension from "@theatre/r3f/dist/extension";
import { useRef } from "react";
import { useEffect } from "react";
import { Autofocus, EffectComposer } from "@react-three/postprocessing";
import { Vector3 } from "three";
import ProjectState from "./assets/TownAnim.theatre-project-state.json";

const prod = import.meta.env.MODE === "production";

const project = getProject("TownAnim",prod ? {
  state : ProjectState 
}: undefined);
const sheet = project.sheet("Scene");

if (!prod) {
  studio.initialize();
  studio.extend(extension);
}

const transitions = {
  Home: [0, 4],
  Castle: [5, 12],
  Windmill: [13, 18],
};

function App() {
  const [currentScreen, setCurrentScreen] = useState("Intro");
  const [targetScreen, setTargetScreen] = useState("Home");

  const cameraTarget = useRef();
  const isSetup = useRef(false);

  useEffect(() => {
    project.ready.then(() => {
      if (currentScreen === targetScreen) {
        return;
      }
      if (isSetup.current && currentScreen === "Intro") {
        return;
      }
      isSetup.current = true;
      const reverve = targetScreen === "Home" && currentScreen !== "Intro";
      const transition = transitions[reverve ? currentScreen : targetScreen];
      if (!transition) {
        return;
      }
      sheet.sequence
        .play({
          range: transition,
          direction: reverve ? "reverse" : "normal",
          rate: reverve ? 2 : 1,
        })
        .then(() => {
          setCurrentScreen(targetScreen);
        });
    });
  }, [targetScreen]);

  return (
    <>
      <UI
        currentScreen={currentScreen}
        onScreenChange={setTargetScreen}
        isAnimating={currentScreen !== targetScreen}
      />
      <Canvas
        gl={{ preserveDrawingBuffer: true }}
        camera={{ position: [5, 5, 10], fov: 30, near: 1 }}
        shadows
      >
        <SoftShadows />
        <SheetProvider sheet={sheet}>
          <PerspectiveCamera
            theatreKey="camera"
            makeDefault
            lookAt={cameraTarget}
            tar
            position={[5, 5, 10]}
            fov={30}
            near={1}
          />
          <e.mesh ref={cameraTarget} visible="editor" theatreKey="cameraTarget">
            <octahedronGeometry args={[0.1, 0]} />
            <meshBasicMaterial color="red" />
          </e.mesh>
          <Experience />
        </SheetProvider>
      </Canvas>
    </>
  );
}

export default App;
