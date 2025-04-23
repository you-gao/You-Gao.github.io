import Navbar from '../navbar/Navbar';
import './Work.css';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { CameraHelper } from 'three';
import { DirectionalLightHelper } from 'three';
import { PointLightHelper } from 'three';
import { Frame } from 'lucide-react';

const Work = () => {
    const canvasRef = useRef(null);
    const pressedKeys = {};

    function hideScrollbar() {
        document.documentElement.style.overflow = 'hidden';
    }
    
    function showScrollbar() {
        document.documentElement.style.overflow = 'auto';
    }

    function initScene() {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);
        return scene;
    }

    function initCamera() {
        const camera = new THREE.PerspectiveCamera(1000, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(-25, -50, 100); // Zoom in on the board
        return camera;
    }

    function initRenderer(canvas) {
        const renderer = new THREE.WebGLRenderer({ canvas });
        renderer.setSize(window.innerWidth, window.innerHeight);
        return renderer;
    }

    function initControls(camera, renderer) {
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, -80, -1000); // Set the target to the center of the scene
        controls.enableRotate = false;
        controls.enablePan = false;
        controls.enableZoom = false;
        return controls;
    }

    function moveCamera(camera, controls) {

        if (!camera || !camera.position) {
            console.error("Camera is not properly initialized.");
            return;
        }      
        if (camera.position.y > -50) {
            camera.position.y = -50; // Prevent camera from going below a certain height
        }
        // Speed of movement
        const speed = 1;

        try {
            // Get the current target position
            var targetPosition = controls.target.clone();
        } catch {
            return;
        }

        // Calculate the direction vector from the camera to the target
        const direction = new THREE.Vector3();
        direction.subVectors(targetPosition, camera.position).normalize(); // Normalize to get unit vector

        // Prevent movement along the Y-axis
        direction.y = 0;
        direction.normalize(); // Re-normalize after modifying the Y component

        // Calculate strafe direction (left/right)
        const strafe = new THREE.Vector3();
        strafe.crossVectors(direction, camera.up).normalize(); // Perpendicular vector

        // Apply movement based on pressed keys
        if (pressedKeys['ArrowUp'] || pressedKeys['w']) {
            camera.position.addScaledVector(direction, speed); // Move forward
        }
        if (pressedKeys['ArrowDown'] || pressedKeys['s']) {
            camera.position.addScaledVector(direction, -speed); // Move backward
        }
        if (pressedKeys['ArrowLeft'] || pressedKeys['a']) {
            camera.position.addScaledVector(strafe, speed); // Strafe left
        }
        if (pressedKeys['ArrowRight'] || pressedKeys['d']) {
            camera.position.addScaledVector(strafe, -speed); // Strafe right
        }

        // Clamp the camera's position within the bounding box
        const boundingBox = {
            minX: -475,
            maxX: 475,
            minZ: -225,
            maxZ: 225,
        };

        camera.position.x = Math.max(boundingBox.minX, Math.min(boundingBox.maxX, camera.position.x));
        camera.position.z = Math.max(boundingBox.minZ, Math.min(boundingBox.maxZ, camera.position.z));

        // Update the controls to reflect the new camera position
        controls.update();
    }

    function panCamera(event, controls) {
        let sensitivity = 0.005; // Adjust this value for faster/slower rotation

        const deltaX = event.movementX || event.mozMovementX || event.webkitMovementX || 0;
        const deltaY = event.movementY || event.mozMovementY || event.webkitMovementY || 0;

        const offset = new THREE.Vector3();
        offset.copy(controls.target).sub(controls.object.position); // Vector from camera to target

        const spherical = new THREE.Spherical();
        spherical.setFromVector3(offset);

        // Update spherical angles based on mouse movement
        spherical.theta += deltaX * sensitivity; // Horizontal rotation
        spherical.phi -= deltaY * sensitivity;   // Vertical rotation

         const epsilon = 0.02; // Small value to prevent flipping
        spherical.phi = Math.max(epsilon, Math.min(Math.PI - epsilon, spherical.phi));

        // Convert back to Cartesian coordinates
        offset.setFromSpherical(spherical);

        const minDistance = 1000; // Adjust this value as needed
        if (offset.length() < minDistance) {
            offset.setLength(minDistance);
        }

        // Update the target position
        controls.target.copy(controls.object.position).add(offset);

        // Notify controls to update
        controls.update();
    }

    function wrapTexture(texture) {
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(1, 15); // Adjust the repeat values as needed
    }

    function buildFloor(texture, size = (200, 1000), location = (0,0,0)) {
        const planeGeometry = new THREE.PlaneGeometry(...size);
        
        let planeMaterial;
        if (typeof texture === 'object' && texture.color) {
            planeMaterial = new THREE.MeshStandardMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            planeMaterial = new THREE.MeshStandardMaterial({ map: texture, side: THREE.DoubleSide });
        }
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.position.set(...location);
        plane.rotation.x = -Math.PI / 2;
        return plane;
    }

    function buildZWall(texture, size = (200, 1000), location = (0,0,0)) {
        const wallGeometry = new THREE.PlaneGeometry(...size);

        let wallMaterial;
        if (typeof texture === 'object' && texture.color) {
            wallMaterial = new THREE.MeshStandardMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            wallMaterial = new THREE.MeshStandardMaterial({ map: texture, side: THREE.DoubleSide });
        }   
        const wall = new THREE.Mesh(wallGeometry, wallMaterial);
        wall.position.set(...location);
        wall.rotation.z = Math.PI / 2; // Rotate the wall to be vertical
        return wall;
    }

    function buildYWall(texture, size = (200, 1000), location = (0,0,0)) {
        const wallGeometry = new THREE.PlaneGeometry(...size);

        let wallMaterial;
        if (typeof texture === 'object' && texture.color) {
            wallMaterial = new THREE.MeshStandardMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            wallMaterial = new THREE.MeshStandardMaterial({ map: texture, side: THREE.DoubleSide });
        }   
        const wall = new THREE.Mesh(wallGeometry, wallMaterial);
        wall.position.set(...location);
        wall.rotation.y = Math.PI / 2; // Rotate the wall to be vertical
        return wall;
    }

    function setUpLights(scene) {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.05); // Ambient light for overall illumination
        scene.add(ambientLight);

        const light = new THREE.PointLight(0xffffff, 50000, 0); // PointLight for 3D lighting
        console.log(light.position);
        light.position.set(0, -200, 50); // Set the light position
        scene.add(light);

        const light2 = new THREE.PointLight(0xffffff, 50000, 0); // PointLight for 3D lighting
        console.log(light2.position);
        light2.position.set(200, -200, 50); // Set the light position
        scene.add(light2);

        const light3 = new THREE.PointLight(0xffffff, 50000, 0); // PointLight for 3D lighting
        light3.position.set(-200, -200, 50); // Set the light position
        scene.add(light3);

        const light4 = new THREE.PointLight(0xffffff, 10000, 0); // PointLight for 3D lighting
        light4.position.set(400, -200, 50); // Set the light position
        scene.add(light4);

        const light5 = new THREE.PointLight(0xffffff, 10000, 0); // PointLight for 3D lighting
        light5.position.set(-400, -200, 50); // Set the light position
        scene.add(light5);

        // Add a helper for the light
        const lightHelper = new THREE.PointLightHelper(light, 10); // 10 is the size of the helper
        scene.add(lightHelper);
    }

    useEffect(() => {
        hideScrollbar();
        let scene, camera, renderer, model, controls;
        let isAnimatingWork = true;
        let texture = null;
        let plane = null;
        
        scene = initScene();
        camera = initCamera();
        renderer = initRenderer(canvasRef.current);
        controls = initControls(camera, renderer);

        const fontLoader = new FontLoader();
        const textureLoader = new THREE.TextureLoader();
        const loader = new GLTFLoader();

        // const cameraHelper = new CameraHelper(camera);
        // scene.add(cameraHelper);

        // MAIN STAGE
        const ambientLight = new THREE.AmbientLight(0xffffff, 1); // Ambient light for overall illumination
        scene.add(ambientLight);

        // setUpLights(scene);
        texture = { color: 0xffffff };
        // plane = buildFloor(texture, [1000, 500], [0, 0, 0]);
        // scene.add(plane);
        plane = buildFloor(texture, [1000, 500], [0, -200, 0]);
        scene.add(plane);
        const floor = loader.load('stage/Floor.glb', (gltf) => {

            model = gltf.scene;
            model.position.set(450, 3, 125);
            model.scale.set(25, 20, 200); // Scale the model down
            model.rotation.x = Math.PI; // Rotate the model to face the camera
            model.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(model);

            const floor1 = model.clone();
            model.position.set(350, 3, 125);
            floor1.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(floor1);

            const floor2 = model.clone();
            model.position.set(250, 3, 125);
            floor2.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(floor2);

            const floor3 = model.clone();
            model.position.set(150, 3, 125);
            scene.add(floor3);

            const floor4 = model.clone();
            model.position.set(50, 3, 125);
            floor4.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(floor4);

            const floor5 = model.clone();
            model.position.set(-50, 3, 125);
            scene.add(floor5);

            const floor6 = model.clone();
            model.position.set(-150, 3, 125);
            floor6.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(floor6);

            const floor7 = model.clone();
            model.position.set(-250, 3, 125);
            floor7.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(floor7);

            const floor8 = model.clone();
            model.position.set(-350, 3, 125);
            scene.add(floor8);

            const floor9 = model.clone();
            model.position.set(-450, 3, 125);
            model.rotation.x = Math.PI; // Rotate the model to face the camera
            scene.add(floor9);
        });

        const walling = loader.load('stage/Walling.glb', (gltf) => {
            model = gltf.scene;
            model.position.set(500, -98, -100);
            model.scale.set(90, 65, 30); // Scale the model down
            model.rotation.x = Math.PI; // Rotate the model to face the camera
            model.rotation.y = Math.PI/2; // Rotate the model to face the camera
            scene.add(model);

            const walling1 = model.clone();
            model.position.set(-500, -98, -100);
            model.rotation.y = Math.PI/-2; // Rotate the model to face the camera
            scene.add(walling1);
        });

        const bamboo = () => {
            const bamboo1 = loader.load('stage/Bamboo.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-475, -98, -220);
                model.scale.set(50, 100, 30); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI/2; // Rotate the model to face the camera
                scene.add(model);

                const bamboo2 = model.clone();
                model.position.set(-475, -98, -200);
                scene.add(bamboo2);

                const bamboo3 = model.clone();
                model.position.set(-475, -98, -180);
                bamboo3.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo3);

                const bamboo4 = model.clone();
                model.position.set(-475, -98, -160);
                bamboo4.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo4);

                const bamboo5 = model.clone();
                model.position.set(-475, -98, -140);
                bamboo5.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo5);

                const bamboo6 = model.clone();
                model.position.set(-475, -98, -120);
                bamboo6.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo6);

            });

            const bambooM = loader.load('stage/BambooM.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-160, 10, -200);
                model.scale.set(20, 50, 10); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI/-2; // Rotate the model to face the camera
                scene.add(model);

                const bamboo2 = model.clone();
                model.position.set(-160, 10, -160);
                scene.add(bamboo2);

                const bamboo3 = model.clone();
                model.position.set(-160, 10, -120);
                bamboo3.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo3);
            });

            const bambooM2 = loader.load('stage/BambooM.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(160, 10, -200);
                model.scale.set(20, 30, 10); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI/2; // Rotate the model to face the camera
                scene.add(model);

                const bamboo2 = model.clone();
                model.position.set(160, 10, -160);
                scene.add(bamboo2);

                const bamboo3 = model.clone();
                model.position.set(160, 10, -120);
                bamboo3.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo3);
            });

            const bambooM3 = loader.load('stage/BambooM.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(475, 0, -220);
                model.scale.set(10, 20, 5); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI/-2; // Rotate the model to face the camera
                scene.add(model);

                const bamboo2 = model.clone();
                model.position.set(475, 10, -200);
                scene.add(bamboo2);

                const bamboo3 = model.clone();
                model.position.set(475, 10, -180);
                bamboo3.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo3);

                const bamboo4 = model.clone();
                model.position.set(475, 10, -160);
                bamboo4.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo4);

                const bamboo5 = model.clone();
                model.position.set(475, 10, -140);
                bamboo5.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo5);

                const bamboo6 = model.clone();
                model.position.set(475, 10, -120);
                bamboo6.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(bamboo6);
            });
        };bamboo();

        const lamp = loader.load('stage/Lamp.glb', (gltf) => {
            model = gltf.scene;
            model.position.set(165, -130, -220);
            model.scale.set(40, 60, 20); // Scale the model down
            model.rotation.x = Math.PI; // Rotate the model to face the camera
            model.rotation.y = .1; // Rotate the model to face the camera
            scene.add(model);

            const lamp_light = new THREE.PointLight(0xffffff, 1, 0); // PointLight for 3D lighting
            lamp_light.position.set(165, -140, -220); // Set the light position
            lamp_light.intensity = 5; // Set the intensity of the light
            lamp_light.distance = 750; // Set the distance of the light
            lamp_light.decay = .2; // Set the decay of the light
            scene.add(lamp_light);

            const lamp_light_helper = new THREE.PointLightHelper(lamp_light, 10); // 10 is the size of the helper
            scene.add(lamp_light_helper);


            const lamp1 = model.clone();
            model.position.set(-165, -130, -220);
            model.rotation.y = Math.PI; // Rotate the model to face the camera
            scene.add(lamp1);

            const lamp_light1 = new THREE.PointLight(0xffffff, 1, 0); // PointLight for 3D lighting
            lamp_light1.position.set(-165, -140, -220); // Set the light position
            lamp_light1.intensity = 5; // Set the intensity of the light
            lamp_light1.distance = 750; // Set the distance of the light
            lamp_light1.decay = .2; // Set the decay of the light
            scene.add(lamp_light1);

        });
        // const wall = loader.load('stage/WallNormal.glb', (gltf) => {
        //     model = gltf.scene;
        //     model.position.set(400, 40, -240);
        //     model.scale.set(60, 50, 10); // Scale the model down
        //     model.rotation.x = Math.PI; // Rotate the model to face the camera
        //     model.rotation.y = Math.PI; // Rotate the model to face the camera
        //     scene.add(model);

        //     const wall1 = model.clone();
        //     model.position.set(175, 40, -240);
        //     scene.add(wall1);

        //     const wall2 = model.clone();
        //     model.position.set(-50, 40, -240);
        //     scene.add(wall2);

        //     const wall3 = model.clone();
        //     model.position.set(-275, 40, -240);
        //     scene.add(wall3);

        //     const wall4 = model.clone();
        //     model.position.set(-500, 40, -240);
        //     scene.add(wall4);

        //     const wall5 = model.clone();
        //     model.position.set(400, 40, 275);
        //     scene.add(wall5);

        //     const wall6 = model.clone();
        //     model.position.set(175, 40, 275);
        //     scene.add(wall6);

        //     const wall7 = model.clone();
        //     model.position.set(-50, 40, 275);
        //     scene.add(wall7);

        //     const wall8 = model.clone();
        //     model.position.set(-275, 40, 275);
        //     scene.add(wall8);

        //     const wall9 = model.clone();
        //     model.position.set(-500, 40, 275);
        //     scene.add(wall9);
        // });

        // const sidewalls = loader.load('stage/Wall.glb', (gltf) => {
        //     model = gltf.scene;
        //     model.position.set(482, 40, 220);
        //     model.scale.set(30, 50, 10); // Scale the model down
        //     model.rotation.x = Math.PI; // Rotate the model to face the camera
        //     model.rotation.y = Math.PI/-2; // Rotate the model to face the camera
        //     scene.add(model);

        //     const sidewall1 = model.clone();
        //     model.position.set(482, 40, 100);
        //     scene.add(sidewall1);

        //     const sidewall2 = model.clone();
        //     model.position.set(482, 40, -20);
        //     scene.add(sidewall2);

        //     const sidewall3 = model.clone();
        //     model.position.set(482, 40, -140);
        //     scene.add(sidewall3);

        //     const sidewall4 = model.clone();
        //     model.position.set(482, 40, -260);
        //     scene.add(sidewall4);

        //     const sidewall5 = model.clone();
        //     model.position.set(-482, 40, 220);
        //     model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //     scene.add(sidewall5);

        //     const sidewall6 = model.clone();
        //     model.position.set(-482, 40, 100);
        //     model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //     scene.add(sidewall6);

        //     const sidewall7 = model.clone();
        //     model.position.set(-482, 40, -20);
        //     model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //     scene.add(sidewall7);

        //     const sidewall8 = model.clone();
        //     model.position.set(-482, 40, -140);
        //     model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //     scene.add(sidewall8);

        //     const sidewall9 = model.clone();
        //     model.position.set(-482, 40, -260);
        //     model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //     scene.add(sidewall9);

        // });
        texture = { color: 0xe6e6e6 };
        plane = buildZWall(texture, [500, 1000], [0, -100, 250]);
        scene.add(plane);
        plane = buildZWall(texture, [500, 1000], [0, -100, -250]);
        scene.add(plane);
        plane = buildYWall(texture, [500, 1000], [500, 0, 0]);
        scene.add(plane);
        plane = buildYWall(texture, [500, 1000], [-500, 0, 0]);
        scene.add(plane);

        // Pin Board
        texture = { color: 0xffffff };
        plane = buildZWall(texture, [125, 150], [-200, -100, 249]);
        scene.add(plane);
        plane = buildZWall(texture, [125, 150], [250, -100, 249]);
        scene.add(plane);
        plane = buildZWall(texture, [125, 150], [25, -100, 249]);
        scene.add(plane);


        // Platforms
        const tile = loader.load('stage/Rug.glb', (gltf) => {
            model = gltf.scene;
            model.position.set(0, -3, -160);
            model.scale.set(90, 1, 80); // Scale the model down
            model.rotation.x = Math.PI; // Rotate the model to face the camera
            model.rotation.y = -Math.PI/2; // Rotate the model to face the camera
            scene.add(model);

            const tile1 = model.clone();
            model.position.set(325, -3, -160);
            scene.add(tile1);

            const tile2 = model.clone();
            model.position.set(-320, -3, -160);
            scene.add(tile2);

        });

        // texture = { color: 0xdadada };
        // plane = buildFloor(texture, [250, 200], [325, -5, -200]);
        // scene.add(plane);
        // plane = buildFloor(texture, [250, 200], [-325, -5, -200]);
        // scene.add(plane);
        // plane = buildFloor(texture, [250, 200], [0, -5, -200]);
        // scene.add(plane);

        // Text on Walls
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToScene(font, scene, 'Tessera Therapeutics');
            addTextToScene(font, scene, '/Biomanufacturing Intern', [441, -130, -250]);
            addTextToScene(font, scene, 'UVA BME Lab', [70, -160, -250]);
            addTextToScene(font, scene, '/Research Assistant', [78, -130, -250]);
            addTextToScene(font, scene, 'Kinsale Insurance', [-245, -160, -250]);
            addTextToScene(font, scene, '/Devops Intern', [-240, -130, -250]);
            let textGeometry = new TextGeometry("Education", {
                font: font,
                size: 9,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            let textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            let textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(500, -145, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = -Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("@ UVA", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(500, -125, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = -Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("+ DS", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(500, -100, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = -Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("CS", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(470, -125, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);

            textGeometry = new TextGeometry("& GDS", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(445, -100, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Current", {
                font: font,
                size: 9,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -145, 205);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Platform", {
                font: font,
                size: 10,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -125, 195);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Intern @", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -105, 185);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Role:", {
                font: font,
                size: 9,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });

            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-490, -145, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Engineering", {
                font: font,
                size: 11,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });

            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-490, -125, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);

            textGeometry = new TextGeometry("AvidXchange", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });

            textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-490, -105, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);
        });

        // // Epigraphs
        // const Epigraphs = () => {
        //     const graph1 = textureLoader.load('text/kinsale.jpeg', (texture) => {
        //         texture.magFilter = THREE.LinearFilter; // Set the magFilter to LinearFilter
        //         texture.minFilter = THREE.LinearMipMapLinearFilter; // Set the minFilter to LinearMipMapLinearFilter
        //         texture.anisotropy = renderer.capabilities.getMaxAnisotropy(); // Set anisotropy to the maximum supported value
        //         const planeGeometry = new THREE.PlaneGeometry(20, 20);
        //         const planeMaterial = new THREE.MeshBasicMaterial({ map: texture , side: THREE.DoubleSide,
        //             transparent: true,
        //             alphaTest: 0.5,
        //         });
        //         const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        //         plane.scale.set(7, 5, 1); 
        //         plane.position.set(-325, -85, -247);
        //         plane.rotation.x = Math.PI; 
        //         plane.rotation.y = Math.PI; 
        //         scene.add(plane);
        //     });
        //     // frame.glb
        //     const frame1  = loader.load('text/frame.glb', (gltf) => {
        //         model = gltf.scene;
        //         model.position.set(-325, -85, -247);
        //         model.scale.set(50, 200, 285); // Scale the model down
        //         model.rotation.x = Math.PI; // Rotate the model to face the camera
        //         model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //         scene.add(model);
        //     });

        //     const graph2 = textureLoader.load('text/uvabme.png', (texture) => {
        //         const planeGeometry = new THREE.PlaneGeometry(20, 20);
        //         const planeMaterial = new THREE.MeshBasicMaterial({ map: texture , side: THREE.DoubleSide,
        //             transparent: true,
        //             alphaTest: 0.5,
        //         });
        //         const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        //         plane.scale.set(7, 5, 1); 
        //         plane.position.set(0, -85, -247);
        //         plane.rotation.x = Math.PI; 
        //         plane.rotation.y = Math.PI; 
        //         scene.add(plane);
        //     });
        //     // frame.glb
        //     const frame2  = loader.load('text/frame.glb', (gltf) => {
        //         model = gltf.scene;
        //         model.position.set(0, -85, -247);
        //         model.scale.set(50, 200, 285); // Scale the model down
        //         model.rotation.x = Math.PI; // Rotate the model to face the camera
        //         model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //         scene.add(model);
        //     });

        //     const tessera = textureLoader.load('text/tessera.png', (texture) => {
        //         const planeGeometry = new THREE.PlaneGeometry(20, 20);
        //         const planeMaterial = new THREE.MeshBasicMaterial({ map: texture , side: THREE.DoubleSide,
        //             transparent: true,
        //             alphaTest: 0.5,
        //         });
        //         const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        //         plane.scale.set(7, 5, 1); 
        //         plane.position.set(325, -85, -247);
        //         plane.rotation.x = Math.PI; 
        //         plane.rotation.y = Math.PI; 
        //         scene.add(plane);
        //     });

        //     // frame.glb
        //     const frame3  = loader.load('text/frame.glb', (gltf) => {
        //         model = gltf.scene;
        //         model.position.set(325, -85, -247);
        //         model.scale.set(50, 200, 285); // Scale the model down
        //         model.rotation.x = Math.PI; // Rotate the model to face the camera
        //         model.rotation.y = Math.PI/2; // Rotate the model to face the camera
        //         scene.add(model);
        //     });


        // };Epigraphs();

        // Text on Back Wall
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToSceneBack(font, scene, 'Tools', [-250, -150, 250]);
            addTextToSceneBack(font, scene, 'Frameworks', [-40, -115, 250]);
            addTextToSceneBack(font, scene, 'Languages', [200, -100, 250]);
        });

        // Year on Scene
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToScene(font, scene, '2023', [350, -5, -100]);
            addTextToScene(font, scene, '2023', [20, -5, -100]);
            addTextToScene(font, scene, '2024', [-295, -5, -100]);
        });


        const EducationSection = () => {
            // load education/bookshelf.glb model
            const bookshelf = loader.load('education/Bookshelf.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(495, -60, 90);
                model.scale.set(15, 25, 10); // Scale the model down
                model.rotation.y = Math.PI / 2; // Rotate the model to face the camera
                scene.add(model);
            });

            const desk = loader.load('education/Desk.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(475, 0, 220);
                model.scale.set(90, 100, 80); // Scale the model down
                model.rotation.y = -Math.PI / 2; // Rotate the model to face the camera
                model.rotation.x = Math.PI ; // Rotate the model to face the camera
                scene.add(model);
            });

            const chair = loader.load('education/ExecutiveChair.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(450, -15, 200);
                model.scale.set(50, 50, 50); // Scale the model down
                model.rotation.y = Math.PI / 2; // Rotate the model to face the camera
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

            const laptop = loader.load('education/Laptop.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(475, -43, 200);
                model.scale.set(.75, .75, .75); // Scale the model down
                model.rotation.z = -Math.PI / 2; // Rotate the model to face the camera
                model.rotation.x = Math.PI / 2; // Rotate the model to face the camera
                // model.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

            const wallart = loader.load('education/WallArt.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(495, -110, 160);
                model.scale.set(70, 70, 70); // Scale the model down
                model.rotation.y = Math.PI / 2; // Rotate the model to face the camera
                scene.add(model);
            });

            const plant = loader.load('education/Plant.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(490, -55, 155);
                model.scale.set(10, 10, 10); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

            const flowerpot = loader.load('education/FlowerPot.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(480, -170, 85);
                model.scale.set(30, 30, 30); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

            const soda = loader.load('education/Soda.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(440, 0, 235);
                model.scale.set(1, 1, 1); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

            const soda2 = loader.load('education/Soda.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(430, -3, 235);
                model.scale.set(1, 1, 1); // Scale the model down
                model.rotation.x = Math.PI / 2; // Rotate the model to face the camera
                scene.add(model);
            });

            const Snorlax = loader.load('education/Snorlax.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(375, -30, 230);
                model.scale.set(125, 125, 125); // Scale the model down
                model.rotation.y = Math.PI; // Rotate the model to face the camera
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });

        };EducationSection();

        const WorkSection = () => {
            const construction = loader.load('currentjob/Construction.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-450, -40, 200);
                model.scale.set(70, 70, 70); // Scale the model down
                model.rotation.y = Math.PI / -1.1; // Rotate the model to face the camera
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });
        };WorkSection();

        const KinsaleSection = () => {
            const duck = loader.load('kinsale/Duck.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-425, -5, -110);
                model.scale.set(5, 5, 5); 
                model.rotation.y = Math.PI / 1.1;
                model.rotation.x = Math.PI; 
                scene.add(model);
            });

            const duck1 = loader.load('kinsale/Duck.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-220, -5, -110);
                model.scale.set(5, 5, 5); 
                model.rotation.y = Math.PI / -1.1; 
                model.rotation.x = Math.PI; 
                scene.add(model);
            });

            const arcade = loader.load('kinsale/Arcade.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-325, -40, -150);
                model.scale.set(15, 15, 15); 
              
                model.rotation.x = Math.PI;
                scene.add(model);
            });

            const doorway = loader.load('kinsale/Doorway.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-410, 0, -230);
                model.scale.set(100, 100, 100);
                model.rotation.y = Math.PI / -1.5; 
                model.rotation.x = Math.PI; 
                scene.add(model);
            });

            const train = loader.load('kinsale/Train.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-250, -10, -200);
                model.scale.set(50, 50, 50); 
                model.rotation.y = Math.PI / -1.5; 
                model.rotation.x = Math.PI; 
                scene.add(model);
            });
        };KinsaleSection();

        const LabSection = () => {
            const desk = loader.load('lab/Desk.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-10, -25, -140);
                model.scale.set(50, 40, 30); 
                model.rotation.x = Math.PI;
                model.rotation.y = .15;
                model.rotation.z = .03; 
                scene.add(model);
            });

            const whiteboard = loader.load('lab/Whiteboard.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-100, -20, -200);
                model.scale.set(7, 7, 10);
                model.rotation.x = Math.PI;
                model.rotation.y = Math.PI / 2.5;
                scene.add(model);
            });

            const lightbulb = loader.load('lab/Light.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-80, -70, -200);
                model.scale.set(2, 2, 2);
                model.rotation.x = Math.PI;
                model.rotation.y = Math.PI / 2.5;
                scene.add(model);
            });

            const debris = loader.load('lab/Debris.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-10, -10, -210);
                model.scale.set(100, 100, 100);
                model.rotation.x = Math.PI;
                scene.add(model);
            });

            const calculator = loader.load('lab/Calculator.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(60, -10, -200);
                model.scale.set(20, 30, 15);
                model.rotation.x = Math.PI;
                model.rotation.y = Math.PI / -1.5
                scene.add(model);
            });

            const airplane = loader.load('lab/Airplane.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(80, -70, -180);
                model.scale.set(.3, .3, .2); 
                model.rotation.x = Math.PI; 
                model.rotation.y = Math.PI / 1.9; 
                scene.add(model);
            });

            const board = loader.load('lab/Board.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(90, 0, -140);
                model.scale.set(7, 10, 10); 
                model.rotation.x = Math.PI; 
                scene.add(model);
            });

            const monitor = loader.load('lab/Monitor.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-10, -40, -130);
                model.scale.set(.15, .15, .15); 
                model.rotation.x = Math.PI / 2; 
                model.rotation.z = Math.PI / -2; 
                scene.add(model);
            });

            const mouse = loader.load('lab/Mouse.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(20, -39, -140);
                model.scale.set(.15, .15, .15); 
                model.rotation.x = -Math.PI; 
                scene.add(model);
            });


        };LabSection();

        const TesseraSection = () => {
            const factory = loader.load("tessera/Factory.glb", (gltf) => {
                model = gltf.scene;
                model.position.set(310,-40,-160);
                model.scale.set(50,50,50);
                model.rotation.x = -Math.PI;
                model.rotation.y = -Math.PI;
                scene.add(model);
            })

            const papers = loader.load("tessera/Papers.glb", (gltf) => {
                model = gltf.scene;
                model.position.set(230, -5, -160);
                model.scale.set(150,100,100);
                model.rotation.y = -.5;
                scene.add(model);
            })

            const desk = loader.load("tessera/Desk.glb", (gltf) => {
                model = gltf.scene;
                model.position.set(400, -15, -160);
                model.scale.set(50,50,50);
                model.rotation.x = -Math.PI;
                model.rotation.y = -Math.PI;
                scene.add(model);
            })

        };TesseraSection();


        const Languages = () => {
            const frame = loader.load('text/FrameB.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(25, -100, 247);
                model.scale.set(220, 200, 200); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });
            const bash = textureLoader.load('languages/bash.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(210, -80, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const python = textureLoader.load('languages/python.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(240, -80, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const javascript = textureLoader.load('languages/javascript.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(270, -80, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const html = textureLoader.load('languages/html.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(15, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(295, -80, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const css = textureLoader.load('languages/css.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(15, 15);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(285, -105, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const c = textureLoader.load('languages/c.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(210, -125, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const cpp = textureLoader.load('languages/c++.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(240, -125, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const php = textureLoader.load('languages/php.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(30, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(270, -125, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const java = textureLoader.load('languages/java.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(310, -55, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

        };Languages();

        const Frameworks = () => {
            const frame = loader.load('text/FrameB.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(-200, -100, 247);
                model.scale.set(230, 200, 200); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });
            const bootstrap = textureLoader.load('frameworks/bootstrap.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(15, 15);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-30, -137, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const django = textureLoader.load('frameworks/django.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-5, -137, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const flask = textureLoader.load('frameworks/flask.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(25, -137, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const react = textureLoader.load('frameworks/react.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-30, -97, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const angular = textureLoader.load('frameworks/angular.png', (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(0, -97, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });
        };Frameworks();

        const Tools = () => {
            const frame = loader.load('text/FrameB.glb', (gltf) => {
                model = gltf.scene;
                model.position.set(250, -100, 247);
                model.scale.set(230, 200, 200); // Scale the model down
                model.rotation.x = Math.PI; // Rotate the model to face the camera
                model.rotation.y = Math.PI; // Rotate the model to face the camera
                scene.add(model);
            });
           const docker = textureLoader.load("tools/docker.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-165, -147, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const kubernetes = textureLoader.load("tools/kubernets.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-140, -147, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const consul = textureLoader.load("tools/consul.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-165, -122, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const terraform = textureLoader.load("tools/terraform.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-140, -122, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const mongo = textureLoader.load("tools/mongodb.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-260, -57, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const redis = textureLoader.load("tools/redis.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-245, -82, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const postgres = textureLoader.load("tools/postgresql.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-235, -57, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const github = textureLoader.load("tools/github.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-260, -132, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const gitlab = textureLoader.load("tools/gitlab.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-235, -132, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const argo = textureLoader.load("tools/argo.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-210, -132, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const aws = textureLoader.load("tools/aws.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-215, -97, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

            const azure = textureLoader.load("tools/azure.png", (texture) => {
                const planeGeometry = new THREE.PlaneGeometry(20, 20);
                const planeMaterial = new THREE.MeshStandardMaterial({ map: texture , side: THREE.DoubleSide,
                    transparent: true,
                    alphaTest: 0.5,
                });
                const plane = new THREE.Mesh(planeGeometry, planeMaterial);
                plane.position.set(-185, -97, 247);
                plane.rotation.x = Math.PI; 
                scene.add(plane);
            });

           };Tools();
       const animate = () => {
            if (!isAnimatingWork) return;
            requestAnimationFrame(animate);
            moveCamera(camera, controls);
            controls.update();
            renderer.render(scene, camera);

        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        window.addEventListener('pointerlockchange', () => {
            if (document.pointerLockElement === canvasRef.current) {
                console.log('Pointer lock enabled');
            } else {
                console.log('Pointer lock disabled');

            }
        });
        canvasRef.current.addEventListener('click', () => {
            // check if dimensions are correct are > 500px
            if (canvasRef.current && !document.pointerLockElement && window.innerWidth > 500) {
                canvasRef.current.requestPointerLock();
            }
        });
        window.addEventListener('mousemove', (event) => {
            if (document.pointerLockElement === canvasRef.current) {
                panCamera(event, controls);
            }
        });

        window.addEventListener('keydown', (event) => {
            pressedKeys[event.key] = true;
        });

        window.addEventListener('keyup', (event) => {
            pressedKeys[event.key] = false;
        });

        let touchStartX = 0;
        let touchStartY = 0;
        let isMovingMode = false;

        const changeMode = () => {
            isMovingMode = !isMovingMode;
            document.getElementById('change-mode').innerHTML = isMovingMode ? 'Move Mode' : 'Pan Mode';
            console.log('Change mode:', isMovingMode);
        }

        const changeModeButton = document.getElementById('change-mode');
        changeModeButton.addEventListener('click', changeMode);

        window.addEventListener('touchstart', (event) => {
            if (event.touches.length === 1) {
            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
            }
        });

        window.addEventListener('touchmove', (event) => {
            if (event.touches.length === 1) {
            const deltaX = event.touches[0].clientX - touchStartX;
            const deltaY = event.touches[0].clientY - touchStartY;

            if (isMovingMode) {
                // Calculate movement direction
                const direction = new THREE.Vector3();
                direction.subVectors(controls.target, camera.position).normalize();
                direction.y = 0;

                // Calculate strafe direction
                const strafe = new THREE.Vector3();
                strafe.crossVectors(direction, camera.up).normalize();

                // Apply movement
                const speed = 0.1;
                camera.position.addScaledVector(direction, -deltaY * speed); // Forward/backward
                camera.position.addScaledVector(strafe, deltaX * speed); // Left/right

                // Update controls
                controls.update();
            }
            else {
                panCamera({ movementX: deltaX, movementY: deltaY }, controls);
            }

            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
            }
        });


        return () => {
            showScrollbar();
            isAnimatingWork = false;
            if (renderer) {
                console.log('Disposing renderer');
                renderer.dispose();
            }
            if (scene) {
                console.log('Disposing scene');
                scene.traverse((object) => {
                    if (object.geometry) {
                        object.geometry.dispose();
                    }
                    if (object.material) {
                        if (Array.isArray(object.material)) {
                            object.material.forEach((material) => material.dispose());
                        } else {
                            object.material.dispose();
                        }
                    }
                });
            }
        };
    }, []);


    return (
        <section className="work">
            <Navbar />
            <div id ="change-mode" className="change-mode">Pan Mode (tap to change)</div>
            <canvas ref={canvasRef} />
        </section>
    );
};

export default Work;

function addTextToScene(font, scene, text, location = [433, -160, -250]) {
    const textGeometry = new TextGeometry(text, {
        font: font,
        size: 15,
        height: 1,
        curveSegments: 12,
        bevelEnabled: false
    });
    const textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
    const textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.position.set(...location);
    textMesh.rotation.x = 0;
    textMesh.rotation.z = Math.PI;
    scene.add(textMesh);
}

function addTextToSceneBack(font, scene, text, location = [433, -150, -250]) {
    const textGeometry = new TextGeometry(text, {
        font: font,
        size: 10,
        height: 3,
        curveSegments: 12,
        bevelEnabled: false
    });
    const textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
    const textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.position.set(...location);
    textMesh.rotation.x = 0;
    textMesh.rotation.z = Math.PI;
    textMesh.rotation.y = Math.PI; // Rotate the text to face the camera
    scene.add(textMesh);
}

function addTextToFloor(font, scene, text, location = [433, 0, -250]) {
    const textGeometry = new TextGeometry(text, {
        font: font,
        size: 10,
        height: 1,
        curveSegments: 12,
        bevelEnabled: false
    });
    const textMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
    const textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.position.set(...location);
    textMesh.rotation.x = -Math.PI / 2; // Rotate the text to be flat on the floor
    textMesh.rotation.y = Math.PI; // Rotate the text to face the camera
    // textMesh.rotation.z = Math.PI / 2; // Rotate the text to face the camera
    scene.add(textMesh);
}

