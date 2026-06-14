import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

var animationId = null;
var renderer = null;
var onResize = null;
var onMouseMove = null;

function initAbout3D() {
    var container = document.getElementById("container3D");
    if (!container) return;

    if (container.clientWidth === 0 || container.clientHeight === 0) {
        requestAnimationFrame(initAbout3D);
        return;
    }

    stopAbout3D();
    startAbout3D(container);
}

function startAbout3D(container) {
    var width = container.clientWidth;
    var height = container.clientHeight;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 2000);
    camera.position.z = 3;

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    var mouseX = width / 2;
    var mouseY = height / 2;
    var object = null;

    var loader = new GLTFLoader();
    loader.load(
        "./src/pages/assets/advisor/scene.gltf",
        function (gltf) {
            object = gltf.scene;

            var box = new THREE.Box3().setFromObject(object);
            var center = box.getCenter(new THREE.Vector3());
            var size = box.getSize(new THREE.Vector3());
            var maxDim = Math.max(size.x, size.y, size.z);

            object.position.sub(center);
            camera.position.z = maxDim * 1.2;
            camera.lookAt(0, 0, 0);

            scene.add(object);
        },
        undefined,
        function (error) {
            console.error("Failed to load 3D model:", error);
        }
    );

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    scene.add(new THREE.DirectionalLight(0xffffff, 1.5));

    function animate() {
        animationId = requestAnimationFrame(animate);

        if (!document.getElementById("container3D")) {
            stopAbout3D();
            return;
        }

        if (object) {
            object.rotation.y = -3 + (mouseX / window.innerWidth) * 3;
            object.rotation.x = -1.2 + (mouseY * 2.5) / window.innerHeight;
        }

        renderer.render(scene, camera);
    }

    onResize = function () {
        if (!container.parentElement) return;

        width = container.clientWidth;
        height = container.clientHeight;

        if (width === 0 || height === 0) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    };

    onMouseMove = function (event) {
        mouseX = event.clientX;
        mouseY = event.clientY;
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("mousemove", onMouseMove);
    animate();
}

function stopAbout3D() {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    if (onResize) {
        window.removeEventListener("resize", onResize);
        onResize = null;
    }

    if (onMouseMove) {
        document.removeEventListener("mousemove", onMouseMove);
        onMouseMove = null;
    }

    if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement) {
            renderer.domElement.parentElement.removeChild(renderer.domElement);
        }
        renderer = null;
    }
}

window.initAbout3D = initAbout3D;
window.stopAbout3D = stopAbout3D;
