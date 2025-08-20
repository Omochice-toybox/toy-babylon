import {
  Color3,
  Engine,
  FreeCamera,
  HemisphericLight,
  MeshBuilder,
  Scene,
  StandardMaterial,
  Vector3,
} from "babylonjs";

const canvas = document.querySelector<HTMLCanvasElement>("#renderCanvas"); // Get the canvas element
const engine = new Engine(canvas, true); // Generate the BABYLON 3D engine
const createScene = () => {
  // Creates a basic Babylon Scene object
  const scene = new Scene(engine);
  // Creates and positions a free camera
  const camera = new FreeCamera("camera1", new Vector3(0, 5, -10), scene);
  // Targets the camera to scene origin
  camera.setTarget(Vector3.Zero());
  // This attaches the camera to the canvas
  camera.attachControl(canvas, true);
  // Creates a light, aiming 0,1,0 - to the sky
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  // Dim the light a small amount - 0 to 1
  light.intensity = 0.7;
  // Built-in 'sphere' shape.
  const sphere = MeshBuilder.CreateSphere(
    "sphere",
    {
      diameter: 2,
      segments: 32,
    },
    scene,
  );
  // Move the sphere upward 1/2 its height
  sphere.position.y = 1;
  // Built-in 'ground' shape.
  const ground = MeshBuilder.CreateGround(
    "ground",
    {
      width: 6,
      height: 6,
    },
    scene,
  );
  const groundMaterial = new StandardMaterial("Ground Material", scene);
  groundMaterial.diffuseColor = Color3.Yellow();
  ground.material = groundMaterial;
  sphere.material = groundMaterial;
  return scene;
};
const scene = createScene(); //Call the createScene function
// Register a render loop to repeatedly render the scene
engine.runRenderLoop(() => {
  scene.render();
});
// Watch for browser/canvas resize events
window.addEventListener("resize", () => {
  engine.resize();
});
