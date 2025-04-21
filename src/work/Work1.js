import Navbar from '../navbar/Navbar';
import './Work.css';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { CameraHelper } from 'three';

const Work = () => {
    const canvasRef = useRef(null);
    function hideScrollbar() {
        document.documentElement.style.overflow = 'hidden';
    }
    
    function showScrollbar() {
        document.documentElement.style.overflow = 'auto';
    }

    useEffect(() => {
        hideScrollbar();
        let scene, camera, renderer, model, controls;
        let isAnimatingWork = true;
            // ------------------------------------------------ Setup ------------------------------------------------
            // Scene, Camera + Controls, Renderer
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0xffffff);

            camera = new THREE.PerspectiveCamera(1000, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 25, 100); // Zoom in on the board

            renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current });
            renderer.setSize(window.innerWidth, window.innerHeight);

            controls = new OrbitControls(camera, renderer.domElement);
            controls.target.set(1, 25, 100);
            controls.enableRotate = true;
            controls.enablePan = false;
            controls.enableZoom = false;

            const fontLoader = new FontLoader();
            const textureLoader = new THREE.TextureLoader();
            const loader = new GLTFLoader();

            // Light
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
            scene.add(ambientLight);

            // ------------------------------------------------ House ------------------------------------------------


            // Floor
            const woodTexture = textureLoader.load('wood.jpg');
            woodTexture.wrapS = THREE.RepeatWrapping;
            woodTexture.wrapT = THREE.RepeatWrapping;
            woodTexture.repeat.set(1, 15); // Adjust the repeat values as needed
            const planeGeometry = new THREE.PlaneGeometry(200, 1000);
            const planeMaterial = new THREE.MeshBasicMaterial({ map: woodTexture, side: THREE.DoubleSide});
            const plane = new THREE.Mesh(planeGeometry, planeMaterial);
            plane.position.set(0, 65, -300);
            plane.rotation.x = -Math.PI / 2;
            scene.add(plane);
        
        const animate = () => {
        if (isAnimatingWork) {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);

            }
        };
        animate();


        // Cleanup on component unmount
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