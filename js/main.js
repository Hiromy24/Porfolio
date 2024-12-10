import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://unpkg.com/three@0.119.1/examples/jsm/controls/OrbitControls.js';


// Crear escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
scene.background = new THREE.Color().setHex(0x000c13);
document.body.appendChild(renderer.domElement);

// Crear controles
const controls = new OrbitControls(camera, renderer.domElement);

// Configuración inicial de la cámara
camera.position.set(0, 5, 10); // Ajusta la posición de la cámara para que el modelo sea visible
controls.update(); // Actualiza los controles


const loader = new GLTFLoader();
loader.load( '/public/blenderObjects/scene.glb', function ( gltf ) {

	scene.add( gltf.scene );
	gltf.scene.scale.set(1,1,1);
	gltf.scene.position.set(0,0,0);
}, undefined, function ( error ) {
	
	console.error( error );
	
} );
// Animación
function animate() {
  requestAnimationFrame(animate);

  controls.update(); // Asegúrate de actualizar los controles en cada frame

  renderer.render(scene, camera);
}

animate();
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });