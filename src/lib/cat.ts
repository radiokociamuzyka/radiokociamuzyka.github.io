// The cyberkitty behind the page, revived from the first site's index.html (May 2025).
import {
	ACESFilmicToneMapping,
	AmbientLight,
	DirectionalLight,
	Group,
	PerspectiveCamera,
	PMREMGenerator,
	PointLight,
	Scene,
	Timer,
	WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { RGBShiftShader } from "three/addons/shaders/RGBShiftShader.js";
import { approach, poseAt } from "./poses";

export async function showCat(container: HTMLElement, modelUrl: string) {
	// first the model: when it does not come, the page stays as it is
	const { scene: model } = await new GLTFLoader().loadAsync(modelUrl);

	const renderer = new WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.toneMapping = ACESFilmicToneMapping;
	container.append(renderer.domElement);

	const scene = new Scene();
	const camera = new PerspectiveCamera(75, 1, 0.1, 100);
	camera.position.z = 2.5;

	const room = new PMREMGenerator(renderer);
	scene.environment = room.fromScene(new RoomEnvironment()).texture;
	room.dispose();

	const sun = new DirectionalLight(0xffffff, 2);
	sun.position.set(5, 5, 5);
	const magenta = new PointLight(0xff00ff, 120, 20);
	magenta.position.set(5, 0, 5);
	const cyan = new PointLight(0x00ffff, 120, 20);
	cyan.position.set(-5, 0, 5);
	scene.add(new AmbientLight(0xffffff, 0.5), sun, magenta, cyan);

	// the pose moves the stand, the idle turn and sway move the cat on it: neither overwrites the other
	const stand = new Group();
	stand.add(model);
	scene.add(stand);

	const composer = new EffectComposer(renderer);
	composer.addPass(new RenderPass(scene, camera));
	const shift = new ShaderPass(RGBShiftShader);
	shift.uniforms.amount.value = 0.002;
	composer.addPass(shift);
	composer.addPass(new OutputPass());

	const still = window.matchMedia("(prefers-reduced-motion: reduce)");
	const timer = new Timer();
	timer.connect(document);

	const moveStand = (part: number) => {
		const room = document.documentElement.scrollHeight - window.innerHeight;
		const { rotation, position } = poseAt(room > 0 ? window.scrollY / room : 0);
		const [x, y, z] = rotation;
		stand.rotation.x += (x - stand.rotation.x) * part;
		stand.rotation.y += (y - stand.rotation.y) * part;
		stand.rotation.z += (z - stand.rotation.z) * part;
		stand.position.x += (position[0] - stand.position.x) * part;
		stand.position.y += (position[1] - stand.position.y) * part;
		stand.position.z += (position[2] - stand.position.z) * part;
	};

	const frame = (time?: number) => {
		timer.update(time);
		const delta = timer.getDelta();
		moveStand(approach(delta));
		model.rotation.y += 0.06 * delta;
		model.position.y = Math.sin(timer.getElapsed() * 0.5) * 0.05;
		composer.render(delta);
	};

	// one picture instead of a film, for those who asked their system for less motion
	const picture = () => {
		moveStand(1);
		composer.render();
	};

	const resize = () => {
		const { clientWidth: width, clientHeight: height } = container;
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
		renderer.setSize(width, height);
		composer.setSize(width, height);
		if (still.matches) picture();
	};

	const start = () => {
		renderer.setAnimationLoop(still.matches ? null : frame);
		if (still.matches) picture();
	};

	window.addEventListener("resize", resize);
	still.addEventListener("change", start);
	resize();
	start();
	container.dataset.ready = "";
}
