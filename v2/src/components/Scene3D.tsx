import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../store/useGameStore';
import type { CharacterLook, HouseState, Weather } from '../types/game';

function makeClayMat(color: string, roughness = 0.78) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 });
}

function buildChibi(look: CharacterLook): THREE.Group {
  const g = new THREE.Group();

  // Legs
  const legMat = makeClayMat('#4A3C35');
  for (const sx of [-0.11, 0.11]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.26, 12), legMat);
    leg.position.set(sx, 0.13, 0);
    leg.castShadow = true;
    g.add(leg);
  }

  // Torso / Outfit
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.48, 16), makeClayMat(look.outfitColor));
  body.position.y = 0.48;
  body.castShadow = true;
  g.add(body);

  // Arms
  for (const sx of [-0.24, 0.24]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.2, 6, 10), makeClayMat(look.outfitColor));
    arm.position.set(sx, 0.52, 0);
    arm.rotation.z = sx < 0 ? 0.25 : -0.25;
    arm.castShadow = true;
    g.add(arm);
  }

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 18), makeClayMat(look.skin, 0.7));
  head.position.y = 0.92;
  head.castShadow = true;
  g.add(head);

  // Eyes
  const eyeMat = makeClayMat('#221A17', 0.3);
  for (const sx of [-0.075, 0.075]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), eyeMat);
    eye.position.set(sx, 0.93, 0.215);
    g.add(eye);
  }

  // Hair or Hijab
  if (look.hijab) {
    const hijab = new THREE.Mesh(new THREE.SphereGeometry(0.265, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.72), makeClayMat(look.hijabColor));
    hijab.position.set(0, 0.94, -0.02);
    hijab.castShadow = true;
    g.add(hijab);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.24, 16), makeClayMat(look.hijabColor));
    drape.position.set(0, 0.73, -0.02);
    g.add(drape);
  } else {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.255, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), makeClayMat(look.hairColor));
    hair.position.set(0, 0.97, -0.01);
    hair.castShadow = true;
    g.add(hair);
  }

  return g;
}

function buildDynamicHouseProps(house: HouseState): THREE.Group {
  const group = new THREE.Group();

  // Day 1 luggage (moves away once lemari_baju is bought!)
  if (!house.furnitureOwned.includes('lemari_baju')) {
    const koper1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.38, 0.26), makeClayMat('#C66B47'));
    koper1.position.set(2.2, 0.19, 2.2);
    koper1.rotation.y = -0.35;
    koper1.castShadow = true;
    group.add(koper1);

    const koper2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 0.24), makeClayMat('#5E8CA8'));
    koper2.position.set(2.65, 0.16, 1.85);
    koper2.rotation.y = 0.2;
    koper2.castShadow = true;
    group.add(koper2);

    const kardus = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.44), makeClayMat('#C89E6A'));
    kardus.position.set(1.75, 0.21, 2.5);
    kardus.castShadow = true;
    group.add(kardus);
  }

  // Bed (only appears after Scene 1.3!)
  if (house.bed !== 'none') {
    const bedGroup = new THREE.Group();
    const h = house.bed === 'lipat' ? 0.14 : house.bed === 'bekas_raka' ? 0.34 : 0.42;
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, h * 0.55, 2.0),
      makeClayMat(house.bed === 'lipat' ? '#D6B892' : '#9C6A44')
    );
    frame.position.y = h * 0.28;
    frame.castShadow = true;
    bedGroup.add(frame);

    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(1.58, h * 0.55, 1.88),
      makeClayMat(house.bed === 'baru' ? '#FFF8EE' : '#F3E5D0')
    );
    mattress.position.y = h * 0.72;
    mattress.castShadow = true;
    bedGroup.add(mattress);

    const blanket = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.09, 1.15),
      makeClayMat(house.bed === 'baru' ? '#E8A2A8' : house.bed === 'bekas_raka' ? '#8DB4C9' : '#B9C89B')
    );
    blanket.position.set(0, h + 0.02, 0.34);
    bedGroup.add(blanket);

    for (const px of [-0.36, 0.36]) {
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.13, 0.36), makeClayMat('#FFFFFF'));
      pillow.position.set(px, h + 0.07, -0.62);
      bedGroup.add(pillow);
    }

    bedGroup.position.set(-1.75, 0, -1.55);
    group.add(bedGroup);
  }

  // Wedding Photo Frame (appears after Scene 1.4! Literally tilted if straight === false!)
  if (house.weddingPhoto) {
    const frameGroup = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 0.06), makeClayMat('#8E5A36'));
    outer.castShadow = true;
    frameGroup.add(outer);
    const canvas = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.5, 0.07), makeClayMat('#FFF5E1'));
    frameGroup.add(canvas);
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), makeClayMat('#DF6B77'));
    heart.position.set(0, 0.03, 0.04);
    frameGroup.add(heart);

    frameGroup.position.set(-0.2, 1.75, -2.92);
    frameGroup.rotation.z = house.weddingPhotoStraight ? 0 : 0.09;
    group.add(frameGroup);
  }

  // Beach Frame (Bab 5 reward)
  if (house.beachFrame) {
    const bf = new THREE.Group();
    bf.add(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.52, 0.06), makeClayMat('#5B8DB8')));
    const sea = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.4, 0.07), makeClayMat('#8FD3E8'));
    bf.add(sea);
    bf.position.set(1.15, 1.72, -2.92);
    group.add(bf);
  }

  // Kitchen Stove + Green 3kg LPG + Cobek (appears after Scene 3.2!)
  if (house.stove) {
    const kit = new THREE.Group();
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.78, 0.72), makeClayMat('#E9D3B0'));
    counter.position.y = 0.39;
    counter.castShadow = true;
    kit.add(counter);

    const stoveTop = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 0.52), makeClayMat('#4A4A4F'));
    stoveTop.position.set(-0.18, 0.83, 0);
    kit.add(stoveTop);

    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.18, 16), makeClayMat('#D9743F', 0.45));
    pot.position.set(-0.32, 0.96, 0);
    kit.add(pot);

    // Iconic Indonesian green 3kg LPG cylinder!
    const lpg = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.44, 16), makeClayMat('#69B35C', 0.4));
    lpg.position.set(0.95, 0.22, 0.05);
    lpg.castShadow = true;
    kit.add(lpg);

    // Cobek stone mortar
    const cobek = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.08, 16), makeClayMat('#595654'));
    cobek.position.set(0.45, 0.82, 0.05);
    kit.add(cobek);

    kit.position.set(1.75, 0, -2.42);
    group.add(kit);
  }

  // Consensus Furniture items (bought via [PILIH: BERDUA]!)
  if (house.furnitureOwned.includes('sofa_awan')) {
    const sofa = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.36, 0.8), makeClayMat('#F4DFC8'));
    base.position.y = 0.18;
    base.castShadow = true;
    sofa.add(base);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.46, 0.2), makeClayMat('#EBD0B3'));
    back.position.set(0, 0.52, -0.3);
    sofa.add(back);
    sofa.position.set(-1.6, 0, 1.35);
    group.add(sofa);
  }

  if (house.furnitureOwned.includes('meja_makan')) {
    const tbl = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.1, 0.85), makeClayMat('#B87B4B'));
    top.position.y = 0.65;
    top.castShadow = true;
    tbl.add(top);
    for (const [lx, lz] of [[-0.5, -0.32], [0.5, -0.32], [-0.5, 0.32], [0.5, 0.32]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 8), makeClayMat('#8E5A36'));
      leg.position.set(lx, 0.325, lz);
      tbl.add(leg);
    }
    tbl.position.set(1.5, 0, 1.15);
    group.add(tbl);
  }

  if (house.furnitureOwned.includes('karpet_bulat')) {
    const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.03, 28), makeClayMat('#EAB7B2', 0.92));
    rug.position.set(-0.2, 0.02, 0.75);
    rug.receiveShadow = true;
    group.add(rug);
  }

  if (house.furnitureOwned.includes('rak_tanaman')) {
    const p = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.35, 14), makeClayMat('#C87849'));
    pot.position.y = 0.18;
    p.add(pot);
    const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), makeClayMat('#6E9B5B'));
    leaves.position.y = 0.56;
    leaves.castShadow = true;
    p.add(leaves);
    p.position.set(-2.65, 0, 0.2);
    group.add(p);
  }

  if (house.furnitureOwned.includes('lampu_bintang')) {
    const lamp = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.35, 10), makeClayMat('#7C5A3D'));
    pole.position.y = 0.68;
    lamp.add(pole);
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.34, 16),
      new THREE.MeshStandardMaterial({ color: '#FCE09B', emissive: '#F5B84B', emissiveIntensity: 0.45 })
    );
    shade.position.y = 1.4;
    lamp.add(shade);
    lamp.position.set(-2.65, 0, -2.45);
    group.add(lamp);
  }

  if (house.furnitureOwned.includes('tv_kayu') || house.ps5Installed) {
    const tv = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.42), makeClayMat('#8E6240'));
    stand.position.y = 0.21;
    tv.add(stand);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.07), makeClayMat('#272B33', 0.3));
    screen.position.set(0, 0.72, 0);
    tv.add(screen);
    if (house.ps5Installed) {
      const ps5 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, 0.24), makeClayMat('#F8F9FA', 0.35));
      ps5.position.set(0.45, 0.6, 0.04);
      tv.add(ps5);
    }
    tv.position.set(-1.6, 0, -0.05);
    group.add(tv);
  }

  if (house.furnitureOwned.includes('lemari_baju')) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.55, 0.52), makeClayMat('#C7956D'));
    cab.position.set(0.1, 0.78, -2.55);
    cab.castShadow = true;
    group.add(cab);
  }

  if (house.furnitureOwned.includes('kursi_goyang')) {
    const chair = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.68, 0.65), makeClayMat('#A56A43'));
    chair.position.set(2.45, 0.34, 0.05);
    chair.castShadow = true;
    group.add(chair);
  }

  // ===== OUTDOOR YARD & FENCE (Starts completely EMPTY until Bab 4.5!) =====
  if (house.yard === 'kebun') {
    // Wooden fence + 3 vegetable plots
    for (let x = -3.2; x <= 3.2; x += 0.64) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.08), makeClayMat('#A47148'));
      post.position.set(x, 0.27, 5.5);
      post.castShadow = true;
      group.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.08, 0.06), makeClayMat('#B98458'));
    rail.position.set(0, 0.38, 5.5);
    group.add(rail);

    for (const bx of [-1.8, 0, 1.8]) {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.9), makeClayMat('#805435'));
      bed.position.set(bx, 0.07, 4.35);
      group.add(bed);
      for (const cx of [-0.35, 0, 0.35]) {
        const plant = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), makeClayMat('#699B4E'));
        plant.position.set(bx + cx, 0.22, 4.35);
        group.add(plant);
      }
    }
  } else if (house.yard === 'taman') {
    // White cottage fence + colorful flowers from Nina
    for (let x = -3.2; x <= 3.2; x += 0.58) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.07), makeClayMat('#FFF8EE'));
      post.position.set(x, 0.28, 5.5);
      group.add(post);
    }
    const colors = ['#F08CA0', '#F7CE68', '#B89BD9', '#F59B69'];
    for (let i = 0; i < 12; i++) {
      const fx = -2.4 + (i % 6) * 0.95;
      const fz = i < 6 ? 4.1 : 4.85;
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), makeClayMat('#78A860'));
      bush.position.set(fx, 0.15, fz);
      group.add(bush);
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), makeClayMat(colors[i % colors.length]));
      bloom.position.set(fx, 0.3, fz);
      group.add(bloom);
    }
  } else if (house.yard === 'teras') {
    // Cozy patio deck + 2 chairs + tea table
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 1.8), makeClayMat('#C89866'));
    deck.position.set(0, 0.06, 4.35);
    deck.receiveShadow = true;
    group.add(deck);
    for (const cx of [-1.05, 1.05]) {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.55), makeClayMat('#E8D3B0'));
      ch.position.set(cx, 0.34, 4.35);
      ch.castShadow = true;
      group.add(ch);
    }
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.42, 16), makeClayMat('#9E6B42'));
    table.position.set(0, 0.32, 4.35);
    group.add(table);
  }

  return group;
}

export function Scene3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const house = useGameStore((s) => s.house);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const phase = useGameStore((s) => s.phase);
  const weather = useGameStore((s) => s.weather);
  const day = useGameStore((s) => s.day);

  const refs = useRef<{
    scene?: THREE.Scene;
    propsGroup?: THREE.Group;
    suamiMesh?: THREE.Group;
    istriMesh?: THREE.Group;
    sunLight?: THREE.DirectionalLight;
    hemiLight?: THREE.HemisphereLight;
    lampLight?: THREE.PointLight;
    rainMesh?: THREE.Points;
    cameraAngle: number;
    cameraDist: number;
    targetX: number;
    targetZ: number;
  }>({ cameraAngle: 0.72, cameraDist: 13.5, targetX: 0.5, targetZ: 0.8 });

  // One-time Three.js scene initialization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#DCE9C8');

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);

    // Lighting
    const hemi = new THREE.HemisphereLight('#FFF8EC', '#8EA478', 0.95);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight('#FFE9C2', 1.25);
    sun.position.set(9, 14, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -10;
    scene.add(sun);

    const lamp = new THREE.PointLight('#FFC973', 0, 9);
    lamp.position.set(0, 2.5, 0);
    scene.add(lamp);

    // Ground grass island
    const grass = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.8, 0.6, 36), makeClayMat('#B7CE95', 0.9));
    grass.position.y = -0.32;
    grass.receiveShadow = true;
    scene.add(grass);

    // Plain dirt front yard (always starts empty, no garden!)
    const dirt = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.04, 2.8), makeClayMat('#D6BE9B', 0.95));
    dirt.position.set(0, 0.01, 4.4);
    dirt.receiveShadow = true;
    scene.add(dirt);

    // House floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.16, 6.2), makeClayMat('#D8B384', 0.8));
    floor.position.set(0, -0.06, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    // Back wall & Left wall (isometric diorama cutaway!)
    const wallMat = makeClayMat('#FFF3DF', 0.85);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.8, 0.22), wallMat);
    backWall.position.set(0, 1.38, -3.0);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.8, 6.2), wallMat);
    leftWall.position.set(-3.0, 1.38, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    scene.add(leftWall);

    // Warm window on back wall
    const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.95, 0.28), makeClayMat('#9E6B42'));
    winFrame.position.set(-1.6, 1.65, -3.0);
    scene.add(winFrame);
    const winGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.75, 0.3),
      new THREE.MeshStandardMaterial({ color: '#BCE4F5', roughness: 0.2, emissive: '#6FB8D9', emissiveIntensity: 0.2 })
    );
    winGlass.position.set(-1.6, 1.65, -3.0);
    scene.add(winGlass);

    // Front doorway threshold
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.6), makeClayMat('#B9926A'));
    step.position.set(0.8, 0.02, 3.25);
    scene.add(step);

    // Decorative background village trees (far behind yard)
    for (const [tx, tz, s] of [[-5.6, -4.4, 1.15], [5.4, -3.8, 1.0], [-6.2, 2.6, 0.9], [6.1, 3.2, 1.05]]) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.1, 10), makeClayMat('#8E5E3C'));
      trunk.position.y = 0.55;
      trunk.castShadow = true;
      tree.add(trunk);
      const top = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), makeClayMat('#78A55F'));
      top.position.y = 1.65;
      top.castShadow = true;
      tree.add(top);
      tree.position.set(tx, 0, tz);
      tree.scale.setScalar(s);
      scene.add(tree);
    }

    // Rain particle system
    const rainCount = 240;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 14;
      rainPos[i * 3 + 1] = Math.random() * 8;
      rainPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rainMesh = new THREE.Points(
      rainGeo,
      new THREE.PointsMaterial({ color: '#A5C7E8', size: 0.11, transparent: true, opacity: 0.75 })
    );
    rainMesh.visible = false;
    scene.add(rainMesh);

    const propsGroup = new THREE.Group();
    scene.add(propsGroup);

    refs.current.scene = scene;
    refs.current.propsGroup = propsGroup;
    refs.current.sunLight = sun;
    refs.current.hemiLight = hemi;
    refs.current.lampLight = lamp;
    refs.current.rainMesh = rainMesh;

    // Resize
    const onResize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    onResize();
    window.addEventListener('resize', onResize);

    // Drag to orbit + wheel to zoom
    let dragging = false;
    let lastX = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      refs.current.cameraAngle = Math.max(0.22, Math.min(1.32, refs.current.cameraAngle - dx * 0.005));
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      refs.current.cameraDist = Math.max(9.5, Math.min(18, refs.current.cameraDist + e.deltaY * 0.006));
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: true });

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const ang = refs.current.cameraAngle;
      const dist = refs.current.cameraDist;
      camera.position.set(Math.sin(ang) * dist, dist * 0.66, Math.cos(ang) * dist + 1.0);
      camera.lookAt(0, 0.7, 0.6);

      // Gentle idle bob on characters
      if (refs.current.suamiMesh) {
        refs.current.suamiMesh.position.y = Math.abs(Math.sin(t * 2.2)) * 0.04;
      }
      if (refs.current.istriMesh) {
        refs.current.istriMesh.position.y = Math.abs(Math.sin(t * 2.2 + 1.2)) * 0.04;
      }

      // Rain animation
      if (rainMesh.visible) {
        const attr = rainGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < rainCount; i++) {
          let y = attr.getY(i) - 0.18;
          if (y < 0) y = 8;
          attr.setY(i, y);
        }
        attr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, []);

  // Update dynamic house props whenever house state changes
  useEffect(() => {
    const { scene, propsGroup } = refs.current;
    if (!scene || !propsGroup) return;
    while (propsGroup.children.length > 0) propsGroup.remove(propsGroup.children[0]);
    propsGroup.add(buildDynamicHouseProps(house));
  }, [house]);

  // Update chibi husband & wife meshes + Semur Jengkol avoidance!
  useEffect(() => {
    const { scene } = refs.current;
    if (!scene) return;
    if (refs.current.suamiMesh) scene.remove(refs.current.suamiMesh);
    if (refs.current.istriMesh) scene.remove(refs.current.istriMesh);

    const sMesh = buildChibi(suami.look);
    const iMesh = buildChibi(istri.look);

    const suamiJengkol = suami.jengkolBreathUntilDay > day;
    const istriJengkol = istri.jengkolBreathUntilDay > day;

    if (!house.doorOpened) {
      sMesh.position.set(0.35, 0, 3.85);
      iMesh.position.set(1.25, 0, 3.85);
      sMesh.rotation.y = Math.PI;
      iMesh.rotation.y = Math.PI;
    } else if (suamiJengkol || istriJengkol) {
      // Funny Semur Jengkol gag: partner steps to opposite corner!
      sMesh.position.set(-1.6, 0, 1.8);
      iMesh.position.set(2.0, 0, -0.5);
      sMesh.rotation.y = 0.7;
      iMesh.rotation.y = -2.2;
    } else {
      sMesh.position.set(-0.45, 0, 0.8);
      iMesh.position.set(0.45, 0, 0.8);
      sMesh.rotation.y = 0.35;
      iMesh.rotation.y = -0.35;
    }

    scene.add(sMesh);
    scene.add(iMesh);
    refs.current.suamiMesh = sMesh;
    refs.current.istriMesh = iMesh;
  }, [suami.look, istri.look, suami.jengkolBreathUntilDay, istri.jengkolBreathUntilDay, day, house.doorOpened]);

  // Update lighting & weather
  useEffect(() => {
    const { scene, sunLight, hemiLight, lampLight, rainMesh } = refs.current;
    if (!scene || !sunLight || !hemiLight || !lampLight || !rainMesh) return;

    const palette: Record<string, { bg: string; sun: string; intensity: number; lamp: number }> = {
      pagi: { bg: '#E7EED0', sun: '#FFE2AE', intensity: 1.15, lamp: 0 },
      berangkat: { bg: '#DCECC8', sun: '#FFF0C8', intensity: 1.25, lamp: 0 },
      kerja: { bg: '#D4E7C5', sun: '#FFF5DD', intensity: 1.35, lamp: 0 },
      pulang: { bg: '#EED6B5', sun: '#FFB978', intensity: 1.05, lamp: 0.3 },
      sore: { bg: '#D5B9A6', sun: '#FF9E64', intensity: 0.85, lamp: 0.9 },
      malam: { bg: '#2B3548', sun: '#6D85B8', intensity: 0.4, lamp: 1.65 },
    };

    const p = palette[phase] ?? palette.pagi;
    const isRain: boolean = (weather as Weather) === 'hujan';
    scene.background = new THREE.Color(isRain && phase !== 'malam' ? '#B9C8BE' : p.bg);
    sunLight.color.set(p.sun);
    sunLight.intensity = isRain ? p.intensity * 0.72 : p.intensity;
    hemiLight.intensity = phase === 'malam' ? 0.52 : isRain ? 0.75 : 0.95;
    lampLight.intensity = p.lamp;
    rainMesh.visible = isRain;
  }, [phase, weather]);

  return <canvas ref={canvasRef} className="scene-canvas" aria-label="Rumah 3D Our Little Universe" />;
}
