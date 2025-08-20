import Navbar from '../navbar/Navbar';
import './Home.css'; 
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import gsap from 'gsap';   


function Home() {
    const canvasRef = useRef(null);
    const fps = 30; // Set a valid frame rate
    const interval = 1000 / fps;
    let lastTime = 0;
    const headingRef = useRef(null);
    const mottoRef = useRef(null);
    const likesRef = useRef(null);
    const mottoLiRefs = useRef([]);
    const likesLiRefs = useRef([]);
    const bottomRef = useRef(null);
    const sphereRef = useRef(null);
    const image1Ref = useRef(null);
    const image2Ref = useRef(null);
    const image3Ref = useRef(null);

    useEffect(() => {
        let scene, camera, renderer, model;
        let isAnimatingHome = true;

        gsap.fromTo(canvasRef.current, { opacity: 0}, { opacity: 1, duration: 2, delay: .2, ease: 'power2.inOut' });
        gsap.fromTo(headingRef.current, { opacity: 0, y: 0}, { y:0, opacity: 1, duration: 2, delay: .2, ease: 'power2.inOut' });
        gsap.fromTo(mottoRef.current, { opacity: 0, x: -100}, { x:0, opacity: 1, duration: 1.5, delay: 1, ease: 'power2.inOut' });
        gsap.fromTo(likesRef.current, { opacity: 0, x: -100}, { x:0, opacity: 1, duration: 1.5, delay: 3, ease: 'power2.inOut' });
        gsap.fromTo(bottomRef.current, { opacity: 0, y: 0}, { y:0, opacity: 1, duration: 2, delay: 5, ease: 'power2.inOut' });
        gsap.fromTo(image1Ref.current, { opacity: 0, y: 0}, { y:0, opacity: 1, duration: 2, delay: 5.5, ease: 'power2.inOut' });
        gsap.fromTo(image2Ref.current, { opacity: 0, y: 0}, { y:0, opacity: 1, duration: 2, delay: 5.75, ease: 'power2.inOut' });
        gsap.fromTo(image3Ref.current, { opacity: 0, y: 0}, { y:0, opacity: 1, duration: 2, delay: 6, ease: 'power2.inOut' });
        gsap.fromTo(sphereRef.current, { opacity: 0}, { opacity: 1, duration: 2, delay: 6.75, ease: 'power2.inOut' });

        mottoLiRefs.current.forEach((li, index) => {
            gsap.fromTo(li, 
                { opacity: 0, x: -100}, 
                { opacity: 1, x:0, duration: 1, delay: 2 + index * .5 }
            );
        });

        likesLiRefs.current.forEach((li, index) => {
            gsap.fromTo(li, 
                { opacity: 0, x: -100}, 
                { opacity: 1, x:0, duration: 1, delay: 4 + index * .5 }
            );
        });

        gsap.to([sphereRef.current], {
            color: '#ffffff', // Target color
            duration: 1,
            repeat: 7,
            yoyo: true,
            ease: 'power2.inOut',
            onComplete: () => {
                gsap.to([sphereRef.current], {
                    color: '#ffffff', // Set back to black
                    duration: 1,
                    ease: 'power2.inOut'
                });
            }
        });

        function init() {
            // Create scene
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0xffffff);

            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 10);
            camera.position.set(.3, .1,.75); 
            
            renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current });
            renderer.setSize(window.innerWidth / 2.25, window.innerHeight / 1.65);

            // Darken Scene
            const ambientLight = new THREE.AmbientLight(0x404040);
            scene.add(ambientLight);

            // Add orbit controls
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
            controls.dampingFactor = 0.25;

            // Middle sphere
            const middle_sphere = new THREE.SphereGeometry(.1, 6, 6);
            const middle_material = new THREE.PointsMaterial({ color: 0x606060, size: .1 });
            const middle_points = new THREE.Points(middle_sphere, middle_material);
            scene.add(middle_points);

	    // Particles around middle
		const particles_x = new THREE.Group();
		const particles_y = new THREE.Group();
		const particles_z = new THREE.Group();

		const cubeGeometry = new THREE.BoxGeometry(0.05, 0.05, 0.05);
		const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
		
	    // Create particles_x (around X-axis)
		for (let i = 0; i < 21; i++) {
		    const angle = i / 20 * Math.PI * 2;
		    const x = Math.sin(angle) * .5;
		    const y = Math.cos(angle) * .35 + (Math.random() - 0.5) * 0.1;
		    const z = 0;

		    const randomSize = 0.015 + Math.random() * 0.07;
            const cubeGeometryRandom = new THREE.BoxGeometry(randomSize, randomSize, randomSize);
            const cube = new THREE.Mesh(cubeGeometryRandom, cubeMaterial);
		    cube.position.set(x, y, z);
		    particles_x.add(cube);
		}

		scene.add(particles_x);

		// Create particles_y (around Y-axis)
		const positions_y = [];
		for (let i = 0; i < 25; i++) {
		    const angle = i / 24 * Math.PI * 1.9;
		    const x = Math.sin(angle) * .60 + (Math.random() - 0.5) * 0.1;
		    const y = 0;
		    const z = Math.cos(angle) * .60 + (Math.random() - 0.5) * 0.1;

            const randomSize = 0.010 + Math.random() * 0.06;
            const cubeGeometryRandom = new THREE.BoxGeometry(randomSize, randomSize, randomSize);
            const cube = new THREE.Mesh(cubeGeometryRandom, cubeMaterial);
		    cube.position.set(x, y, z);
		    particles_y.add(cube);
		}

		scene.add(particles_y);

		// Create particles_z (around Z-axis)
		for (let i = 0; i < 21; i++) {
		    const angle = i / 20 * Math.PI * 2;
		    const x = 0;
		    const y = Math.sin(angle) * .4;
		    const z = Math.cos(angle) * .4;

		    const randomSize = 0.015 + Math.random() * 0.07;
            const cubeGeometryRandom = new THREE.BoxGeometry(randomSize, randomSize, randomSize);
            const cube = new THREE.Mesh(cubeGeometryRandom, cubeMaterial);
		    cube.position.set(x, y, z);
		    particles_z.add(cube);
		}

		scene.add(particles_z);

		const particles_x_clone = new THREE.Group();

		for (let i = 0; i < 21; i++) {
		    const angle = i / 20 * Math.PI * 2;
		    const x = Math.sin(angle) * .4;
		    const y = Math.cos(angle) * .4 + (Math.random() - 0.1) * 0.2; // Add random Y component
		    const z = 0;
		    
		    const randomSize = 0.015 + Math.random() * 0.07;
            const cubeGeometryRandom = new THREE.BoxGeometry(randomSize, randomSize, randomSize);
            const cube = new THREE.Mesh(cubeGeometryRandom, cubeMaterial);
		    cube.position.set(x, y, z);
		    particles_x_clone.add(cube);
		}

		scene.add(particles_x_clone);

        // Function to handle window resize
        function onWindowResize() {
            // Update camera aspect ratio and projection matrix
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();

            // Update renderer size 
            renderer.setSize(window.innerWidth / 2.5 , window.innerHeight / 1.65);
        }
        window.addEventListener('resize', onWindowResize, false);

        // Animation loop
        // Render loop
        const animate = (time) => {
            if (isAnimatingHome) {
                requestAnimationFrame(animate);
                
                // Calculate the time difference
                const delta = time - lastTime;
                // If enough time has passed, render the frame
                if (delta > interval) {
                    // Spin the Middle Sphere
                    middle_points.rotation.x += 0.05;

                    // Update Rotations

		    particles_x.rotation.x += 0.03;
                    particles_x.rotation.y += 0.03;
                    particles_x.rotation.z += 0.05;
		    
		    particles_x_clone.rotation.x -= 0.03;
                    particles_x_clone.rotation.y += 0.03;
                    particles_x_clone.rotation.z -= 0.05;

                    particles_y.rotation.y += 0.05;

                    particles_z.rotation.y += 0.03;
                    particles_z.rotation.z += 0.05;

                    lastTime = time - (delta % interval);        
                    controls.update();
                    renderer.render(scene, camera);
                }
            }
        };
            animate();
        }

        init();

        // Cleanup on component unmount
        return () => {
            isAnimatingHome = false;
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
                            object.material.forEach((material) => {
                                material.dispose();
                                if (material.map) {
                                    material.map.dispose();
                                }
                            });
                        } else {
                            object.material.dispose();
                            if (object.material.map) {
                                object.material.map.dispose();
                            }
                        }
                    }
                    if (object instanceof THREE.WebGLRenderTarget) {
                        object.dispose();
                    }
                });
            }
        };
    }, []);

return (
<section className="home">
    <Navbar />
    <div>   
    <table className="table-container">
        <tr>
          
            <td className="table-cell" style={{ textAlign: 'right' }}>
                <div id="motto_container">
                 <div ><h1 ref={headingRef} style={{textAlign: 'right'}}>hi i'm you :)</h1></div>
                 <div ref={mottoRef}>
                 <h2 className="dynamic-margin-head" style={{color: "grey", marginBot: "0px"}}>my design philosophy:</h2>
                 <ul> 
                    <li ref={el => mottoLiRefs.current[0] = el}>
                        <h1>minimal, sustainable,</h1>
                    </li>
                    <li ref={el => mottoLiRefs.current[1] = el}>
                        <h1>pragmatic & effective</h1>
                    </li>
                </ul>
                 </div>


                <div ref={likesRef}>
                <h2 style={{color: "grey"}} className="dynamic-margin-head">i'm dedicated to:</h2>
                <ul>
                    <li ref={el => likesLiRefs.current[0] = el}>
                        <h1>making cool things</h1>
                    </li>
                    <li ref={el => likesLiRefs.current[1] = el}>
                        <h1 >learning new stuff</h1>
                    </li>
                </ul>
                </div>

                <div ref={bottomRef}>
                <h2 className="dynamic-margin" style={{textAlign: 'right', color: "grey", marginBot: "0px"}}>stay connected!</h2>
                <div style={{display: 'flex', justifyContent: 'right'}}>
                    <a href="https://github.com/You-Gao/" target="_blank" rel="noreferrer">
                    <img ref={image1Ref} style={{height: '50px', width: '50px', margin: '0 10px'}} src="github_logo.png" alt="Image 1"/>
                    </a>
                    <a href="https://blog.yougao.dev" target="_blank" rel="noreferrer">
                    <img ref={image2Ref} style={{height: '50px', width: '50px', margin: '0 10px'}} src="blog.png" alt="Image "/>
                    </a>
                    <a href="https://yougao.dev" target="_blank" rel="noreferrer">
                    <img ref={image3Ref} style={{height: '50px', width: '50px'}} src="logo.png" alt="Image 3"/>
                    </a>
                </div>
                </div>
            </div>
        </td>
  <td className="table-cell hide-on-small">
                <div id="animation_container">
                <canvas ref={canvasRef} />
                <h1 style={{textAlign: 'center'}} ref={sphereRef}>spinny thing fun.</h1>

                </div>
            </td>
        </tr>
    </table>
    </div>
</section>
);
};

export default Home;
