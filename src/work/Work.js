import Navbar from '../navbar/Navbar';
import './Work.css';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { CameraHelper } from 'three';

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
        controls.enableRotate = true;
        controls.enablePan = false;
        controls.enableZoom = false;
        return controls;
    }

    function moveCamera(camera, controls) {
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
        console.log(camera.position.x, camera.position.z);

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

        // // Clamp the vertical angle to prevent flipping
        const minPhi = 0.1; // Just above the horizon
        const maxPhi = Math.PI - 0.1; // Just below the opposite horizon
        spherical.phi = Math.max(minPhi, Math.min(maxPhi, spherical.phi));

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
            planeMaterial = new THREE.MeshBasicMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            planeMaterial = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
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
            wallMaterial = new THREE.MeshBasicMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            wallMaterial = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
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
            wallMaterial = new THREE.MeshBasicMaterial({ color: texture.color, side: THREE.DoubleSide });
        }
        else if (texture instanceof THREE.Texture) {
            wallMaterial = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
        }   
        const wall = new THREE.Mesh(wallGeometry, wallMaterial);
        wall.position.set(...location);
        wall.rotation.y = Math.PI / 2; // Rotate the wall to be vertical
        return wall;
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
        
        texture = { color: 0xfffff0 };
        plane = buildFloor(texture, [1000, 500], [0, 0, 0]);
        scene.add(plane);
        plane = buildFloor(texture, [1000, 500], [0, -200, 0]);
        scene.add(plane);

        texture = { color: 0xdadada };
        plane = buildZWall(texture, [500, 1000], [0, -100, 250]);
        scene.add(plane);
        plane = buildZWall(texture, [500, 1000], [0, -100, -250]);
        scene.add(plane);
        plane = buildYWall(texture, [500, 1000], [500, 0, 0]);
        scene.add(plane);
        plane = buildYWall(texture, [500, 1000], [-500, 0, 0]);
        scene.add(plane);

        // Platforms
        plane = buildFloor(texture, [250, 200], [325, -5, -200]);
        scene.add(plane);
        plane = buildFloor(texture, [250, 200], [-325, -5, -200]);
        scene.add(plane);
        plane = buildFloor(texture, [250, 200], [0, -5, -200]);
        scene.add(plane);

        // Text on Walls
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToScene(font, scene, 'Tessera Therapeutics');
            addTextToScene(font, scene, 'UVA BME Lab', [50, -150, -250]);
            addTextToScene(font, scene, 'Kinsale Insurance', [-233, -150, -250]);
            let textGeometry = new TextGeometry("Education", {
                font: font,
                size: 15,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            let textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            let textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(500, -150, 250);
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
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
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
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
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
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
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
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(445, -100, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Present", {
                font: font,
                size: 14,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -150, 180);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Platform Engineering", {
                font: font,
                size: 12,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -125, 90);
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
            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-500, -100, 180);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI / 2;
            scene.add(textMesh);

            textGeometry = new TextGeometry("Day:", {
                font: font,
                size: 15,
                height: 1,
                curveSegments: 12,
                bevelEnabled: false
            });

            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-490, -150, 250);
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

            textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(-490, -125, 250);
            textMesh.rotation.x = 0;
            textMesh.rotation.z = Math.PI;
            textMesh.rotation.y = Math.PI;
            scene.add(textMesh);
        });

        // Text on Floor
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToFloor(font, scene, 'Biomanufacturing Intern', [410, 0, -50]);
            addTextToFloor(font, scene, 'Research Assistant', [55, -5, -50]);
            addTextToFloor(font, scene, 'Devops Intern', [-265, -5, -50]);
        });

        // Year on Scene
        fontLoader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            addTextToScene(font, scene, '2023', [300, 0, -80]);
            addTextToScene(font, scene, '2023', [-50, 0, -80]);
            addTextToScene(font, scene, '2023', [-350, 0, -80]);
        });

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

        window.addEventListener('keydown', (event) => moveCamera(event, camera, controls));
        window.addEventListener('pointerlockchange', () => {
            camera.position.set(0, -50, 100); // Reset camera position on resize
            if (document.pointerLockElement === canvasRef.current) {
                console.log('Pointer lock enabled');
            } else {
                console.log('Pointer lock disabled');

            }
        });
        canvasRef.current.addEventListener('click', () => {
            if (canvasRef.current) {
                canvasRef.current.requestPointerLock();
            }
        });
        window.addEventListener('mousemove', (event) => {
            if (document.pointerLockElement === canvasRef.current) {
                panCamera(event, controls);
            }
        });
        window.addEventListener('wheel', (event) => {
            if (event.deltaY < 0) {
                moveCamera({ key: 'wheeldown' }, camera, controls);
            }
            if (event.deltaY > 0) {
                moveCamera({ key: 'wheelup' }, camera, controls);
            }
        });

        window.addEventListener('keydown', (event) => {
            pressedKeys[event.key] = true;
        });

        window.addEventListener('keyup', (event) => {
            pressedKeys[event.key] = false;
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
            <canvas ref={canvasRef} />;
        </section>
    );
};

export default Work;

function addTextToScene(font, scene, text, location = [433, -150, -250]) {
    const textGeometry = new TextGeometry(text, {
        font: font,
        size: 15,
        height: 1,
        curveSegments: 12,
        bevelEnabled: false
    });
    const textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.position.set(...location);
    textMesh.rotation.x = 0;
    textMesh.rotation.z = Math.PI;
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
    const textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.position.set(...location);
    textMesh.rotation.x = -Math.PI / 2; // Rotate the text to be flat on the floor
    textMesh.rotation.y = Math.PI; // Rotate the text to face the camera
    // textMesh.rotation.z = Math.PI / 2; // Rotate the text to face the camera
    scene.add(textMesh);
}

