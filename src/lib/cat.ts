// The cyberkitty behind the page, revived from the first site's index.html (May 2025).
import {
	ACESFilmicToneMapping,
	AmbientLight,
	Color,
	DirectionalLight,
	Group,
	PerspectiveCamera,
	PMREMGenerator,
	PointLight,
	Scene,
	Timer,
	WebGLRenderer,
} from "three";
import { AsciiEffect } from "three/addons/effects/AsciiEffect.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { RGBShiftShader } from "three/addons/shaders/RGBShiftShader.js";
import { heads, place } from "./parade";
import { approach, poseAt } from "./poses";

// `slide`: a row of cats drawn in letters, bouncing and sliding to the right (1) or to the left (-1);
// the letters come from 3d-model-display/main.js of FRONTEND-www.sms.ngo. 0 is the one cat in colours.
export async function showCat(
	container: HTMLElement,
	modelUrl: string,
	slide = 0,
) {
	const ascii = slide !== 0;
	// first the model: when it does not come, the page stays as it is
	const { scene: model } = await new GLTFLoader().loadAsync(modelUrl);

	const renderer = new WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.toneMapping = ACESFilmicToneMapping;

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

	const { element, setSize, draw } = ascii
		? letters(renderer, scene, camera)
		: colours(renderer, scene, camera);
	container.append(element);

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

	// the row of the error pages: copies share the model's shape and colours
	const row = [model];
	const parade = (seconds: number) => {
		row.forEach((head, index) => {
			const { x, y } = place(index, row.length, seconds, slide);
			head.position.set(x, y, 0);
			head.rotation.y = Math.sin(seconds * 0.7 + x) * 0.5;
		});
	};

	let drawn = 0;
	const frame = (time = 0) => {
		// every picture in letters rewrites a page of text: 20 a second are enough
		if (ascii && time - drawn < 50) return;
		drawn = time;
		timer.update(time);
		const delta = timer.getDelta();
		if (ascii) parade(timer.getElapsed());
		else {
			moveStand(approach(delta));
			model.rotation.y += 0.06 * delta;
			model.position.y = Math.sin(timer.getElapsed() * 0.5) * 0.05;
		}
		draw();
	};

	// one picture instead of a film, for those who asked their system for less motion
	const picture = () => {
		if (ascii) parade(0);
		else moveStand(1);
		draw();
	};

	const resize = () => {
		const { clientWidth: width, clientHeight: height } = container;
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
		renderer.setSize(width, height);
		setSize(width, height);
		if (ascii) {
			const seen =
				2 *
				camera.position.z *
				Math.tan((camera.fov * Math.PI) / 360) *
				camera.aspect;
			while (row.length < heads(seen)) {
				const head = model.clone();
				stand.add(head);
				row.push(head);
			}
		}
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

function colours(
	renderer: WebGLRenderer,
	scene: Scene,
	camera: PerspectiveCamera,
) {
	const composer = new EffectComposer(renderer);
	composer.addPass(new RenderPass(scene, camera));
	const shift = new ShaderPass(RGBShiftShader);
	shift.uniforms.amount.value = 0.002;
	composer.addPass(shift);
	composer.addPass(new OutputPass());
	return {
		element: renderer.domElement,
		setSize: (width: number, height: number) => composer.setSize(width, height),
		draw: () => composer.render(),
	};
}

function letters(
	renderer: WebGLRenderer,
	scene: Scene,
	camera: PerspectiveCamera,
) {
	scene.background = new Color(0x000000);
	const effect = new AsciiEffect(renderer, " .:-+*=%@#", { invert: true });
	return {
		element: effect.domElement,
		setSize: (width: number, height: number) => effect.setSize(width, height),
		draw: () => effect.render(scene, camera),
	};
}
