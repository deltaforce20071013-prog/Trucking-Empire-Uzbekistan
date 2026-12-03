import { GLTFLoader } from
'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

loader.load('./assets/man_tgx.glb', (gltf) => {
    const truck = gltf.scene;

    truck.scale.setScalar(1);
    truck.position.set(0, 0, 0);

    scene.add(truck);
}, undefined, (error) => {
    console.error('MAN model yuklanmadi:', error);
});
