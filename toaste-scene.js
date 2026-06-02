(function () {
  "use strict";

  var ToasteScene = {};

  var COL_NAVY = new THREE.Color("#0a1326");
  var COL_TROUGH = new THREE.Color("#26467e");
  var COL_GOLD = new THREE.Color("#f5b50a");
  var COL_CREAM = new THREE.Color("#ffe9a8");

  var renderer, scene, camera, clock, raf;
  var terrain, terrainPos, terrainCol;
  var particles, particleSpeeds, particleCount;
  var toastGroup, butter, halo;
  var W = 0;
  var H = 0;
  var isMobile = false;

  var scrollTarget = 0;
  var scrollEased = 0;
  var time = 0;
  var mouseX = 0;
  var mouseY = 0;
  var mouseEaseX = 0;
  var mouseEaseY = 0;

  var CAM_START = new THREE.Vector3(0, 9, 42);
  var CAM_END = new THREE.Vector3(0, 4.5, -92);
  var LOOK_START = new THREE.Vector3(0, 0, -26);
  var LOOK_END = new THREE.Vector3(0, -4, -210);
  var camPos = new THREE.Vector3();
  var lookPos = new THREE.Vector3();

  function waveHeight(x, z, t) {
    var h = 0;
    h += Math.sin(x * 0.14 + t * 0.62) * 2.8;
    h += Math.sin(z * 0.17 - t * 0.48) * 2.2;
    h += Math.sin((x + z) * 0.09 + t * 0.4) * 1.9;
    h += Math.cos(x * 0.05 - z * 0.075 + t * 0.3) * 3.1;
    h += Math.sin(Math.sqrt(x * x + z * z) * 0.08 - t * 0.7) * 1.4;
    return h;
  }

  function makeGlowTexture(hex) {
    var canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    var ctx = canvas.getContext("2d");
    var grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, hex);
    grd.addColorStop(0.25, hex);
    grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }

  function buildTerrain() {
    var gridW = 280;
    var gridD = 300;
    var segX = isMobile ? 80 : 150;
    var segY = isMobile ? 80 : 150;

    var geo = new THREE.PlaneGeometry(gridW, gridD, segX, segY);
    geo.rotateX(-Math.PI / 2);

    var count = geo.attributes.position.count;
    var colors = new Float32Array(count * 3);
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    var mat = new THREE.MeshBasicMaterial({
      wireframe: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      fog: true
    });

    terrain = new THREE.Mesh(geo, mat);
    terrain.position.set(0, -7, -70);
    scene.add(terrain);

    terrainPos = geo.attributes.position;
    terrainCol = geo.attributes.color;
  }

  function updateTerrain(t) {
    var pos = terrainPos.array;
    var col = terrainCol.array;

    for (var i = 0; i < pos.length; i += 3) {
      var x = pos[i];
      var z = pos[i + 2];
      var h = waveHeight(x, z, t);
      pos[i + 1] = h;

      var tt = (h + 7) / 14;
      if (tt < 0) tt = 0;
      if (tt > 1) tt = 1;
      var g = Math.pow(tt, 1.7);
      var r, gg, b;
      if (g < 0.78) {
        var k = g / 0.78;
        r = COL_TROUGH.r + (COL_GOLD.r - COL_TROUGH.r) * k;
        gg = COL_TROUGH.g + (COL_GOLD.g - COL_TROUGH.g) * k;
        b = COL_TROUGH.b + (COL_GOLD.b - COL_TROUGH.b) * k;
      } else {
        var k2 = (g - 0.78) / 0.22;
        r = COL_GOLD.r + (COL_CREAM.r - COL_GOLD.r) * k2;
        gg = COL_GOLD.g + (COL_CREAM.g - COL_GOLD.g) * k2;
        b = COL_GOLD.b + (COL_CREAM.b - COL_GOLD.b) * k2;
      }
      col[i] = r;
      col[i + 1] = gg;
      col[i + 2] = b;
    }

    terrainPos.needsUpdate = true;
    terrainCol.needsUpdate = true;
  }

  function buildParticles() {
    particleCount = isMobile ? 260 : 850;
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(particleCount * 3);
    particleSpeeds = new Float32Array(particleCount);

    for (var i = 0; i < particleCount; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 180;
      pos[i * 3 + 1] = Math.random() * 46 - 8;
      pos[i * 3 + 2] = -180 + Math.random() * 240;
      particleSpeeds[i] = 0.4 + Math.random() * 1.4;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

    var mat = new THREE.PointsMaterial({
      size: isMobile ? 1.1 : 0.85,
      map: makeGlowTexture("rgba(245,200,80,1)"),
      color: 0xffd770,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      fog: true
    });

    particles = new THREE.Points(geo, mat);
    scene.add(particles);
  }

  function updateParticles(dt) {
    var pos = particles.geometry.attributes.position.array;
    for (var i = 0; i < particleCount; i += 1) {
      var iy = i * 3 + 1;
      pos[iy] += particleSpeeds[i] * dt;
      if (pos[iy] > 40) pos[iy] = -10;
    }
    particles.geometry.attributes.position.needsUpdate = true;
    particles.rotation.y += dt * 0.012;
  }

  function buildToast() {
    toastGroup = new THREE.Group();

    var shape = new THREE.Shape();
    var w = 6.4;
    var h = 5.2;
    shape.moveTo(-w / 2, -h / 2);
    shape.lineTo(w / 2, -h / 2);
    shape.lineTo(w / 2, h / 2 - 1.8);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - 1.7, h / 2);
    shape.quadraticCurveTo(0, h / 2 + 1.5, -(w / 2 - 1.7), h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 1.8);
    shape.lineTo(-w / 2, -h / 2);

    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.9,
      bevelEnabled: true,
      bevelThickness: 0.5,
      bevelSize: 0.5,
      bevelSegments: 5,
      steps: 1,
      curveSegments: 24
    });
    geo.center();

    var matFace = new THREE.MeshStandardMaterial({
      color: 0xf3c14a,
      metalness: 0.35,
      roughness: 0.42,
      emissive: 0x3a2600,
      emissiveIntensity: 0.35
    });
    var matCrust = new THREE.MeshStandardMaterial({
      color: 0xc6850f,
      metalness: 0.4,
      roughness: 0.55,
      emissive: 0x2a1a00,
      emissiveIntensity: 0.3
    });
    var toast = new THREE.Mesh(geo, [matFace, matCrust]);
    toastGroup.add(toast);

    var butterGeo = new THREE.BoxGeometry(1.15, 0.55, 1.15);
    butter = new THREE.Mesh(
      butterGeo,
      new THREE.MeshStandardMaterial({
        color: 0xffe08a,
        metalness: 0.2,
        roughness: 0.3,
        emissive: 0xffb52a,
        emissiveIntensity: 0.9
      })
    );
    butter.rotation.set(0.3, 0.6, 0.15);
    butter.position.set(0.4, 1.7, 1.5);
    toastGroup.add(butter);

    var haloMat = new THREE.SpriteMaterial({
      map: makeGlowTexture("rgba(245,181,10,0.9)"),
      color: 0xf5b50a,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    halo = new THREE.Sprite(haloMat);
    halo.scale.set(28, 28, 1);
    halo.position.set(0, 0, -2.5);
    toastGroup.add(halo);

    toastGroup.position.set(13, 7, 18);
    toastGroup.scale.setScalar(1.25);
    scene.add(toastGroup);
  }

  function visibilityFromScroll() {
    var v = 1 - scrollEased / 0.16;
    if (v < 0) v = 0;
    if (v > 1) v = 1;
    return v;
  }

  function updateToast(t) {
    toastGroup.rotation.y = t * 0.42;
    toastGroup.rotation.x = Math.sin(t * 0.5) * 0.12;
    toastGroup.position.y = 7 + Math.sin(t * 1.1) * 0.5;

    butter.position.y = 1.7 + Math.sin(t * 1.8) * 0.25;
    butter.rotation.y += 0.012;
    butter.rotation.x += 0.006;

    var pulse = 0.5 + 0.12 * Math.sin(t * 2);
    halo.material.opacity = pulse * visibilityFromScroll();
    var hs = 28 + Math.sin(t * 2) * 2.2;
    halo.scale.set(hs, hs, 1);

    var vis = visibilityFromScroll();
    toastGroup.visible = vis > 0.01;
    toastGroup.scale.setScalar(vis * 1.25);
    toastGroup.position.z = 18 - (1 - vis) * 10;
  }

  function buildLights() {
    scene.add(new THREE.AmbientLight(0x223255, 0.7));

    var key = new THREE.DirectionalLight(0xfff0cf, 1.5);
    key.position.set(12, 18, 14);
    scene.add(key);

    var rim = new THREE.DirectionalLight(0xf5b50a, 1.6);
    rim.position.set(-10, 6, -16);
    scene.add(rim);

    var fill = new THREE.DirectionalLight(0x3a6cff, 0.7);
    fill.position.set(-14, -4, 10);
    scene.add(fill);

    var spot = new THREE.PointLight(0xffd27a, 1.1, 60);
    spot.position.set(0, 14, 18);
    scene.add(spot);
  }

  function easeInOut(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function updateCamera() {
    var e = easeInOut(scrollEased);
    camPos.lerpVectors(CAM_START, CAM_END, e);
    camPos.x += mouseEaseX * 3.4;
    camPos.y += -mouseEaseY * 2.2;
    camera.position.copy(camPos);

    lookPos.lerpVectors(LOOK_START, LOOK_END, e);
    lookPos.x += mouseEaseX * 1.2;
    camera.lookAt(lookPos);
  }

  function animate() {
    raf = requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.05);
    time += dt;

    scrollEased += (scrollTarget - scrollEased) * 0.06;
    mouseEaseX += (mouseX - mouseEaseX) * 0.05;
    mouseEaseY += (mouseY - mouseEaseY) * 0.05;

    updateTerrain(time);
    updateParticles(dt);
    updateToast(time);
    updateCamera();

    renderer.render(scene, camera);
  }

  function onResize() {
    W = window.innerWidth;
    H = window.innerHeight;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H);
  }

  ToasteScene.init = function (canvas) {
    W = window.innerWidth;
    H = window.innerHeight;
    isMobile = W < 768;

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: !isMobile,
      alpha: false,
      preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(W, H);
    renderer.setClearColor(COL_NAVY, 1);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1326, 0.0062);

    camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 600);
    camera.position.copy(CAM_START);
    clock = new THREE.Clock();

    buildLights();
    buildTerrain();
    buildParticles();
    buildToast();

    window.addEventListener("resize", onResize);
    animate();
    requestAnimationFrame(function () {
      canvas.classList.add("ready");
    });
  };

  ToasteScene.setScroll = function (p) {
    scrollTarget = Math.max(0, Math.min(1, p));
  };

  ToasteScene.setMouse = function (x, y) {
    mouseX = x;
    mouseY = y;
  };

  ToasteScene.dispose = function () {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    if (renderer) renderer.dispose();
  };

  window.ToasteScene = ToasteScene;
})();
