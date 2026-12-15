import * as THREE from 'three';
import { TGALoader } from 'three/addons/loaders/TGALoader.js';

// Static MilkShape3D v4 loader for the Armada artwork supplied with the game.
// These assets are bundled locally so they work in the offline release.
const MODEL_ROOT = './legacy-models/';
const loader = new TGALoader();
const modelCache = new Map();
const textureCache = new Map();

const MODELS = {
  klingon: {
    scout: { file:'klingon/kfrigate2.ms3d' }, frigate: { file:'klingon/kfrigate2.ms3d' },
    cruiser: { file:'klingon/kcruise4.ms3d' }, carrier: { file:'klingon/kbattle3.ms3d' },
    destroyer: { file:'klingon/kdestroy2.ms3d' }, heavycarrier: { file:'klingon/kcruise5.ms3d' },
  },
  romulan: { cruiser:{file:'romulan/rspecial1204.ms3d'} },
  borg: {
    frigate:{file:'borg/bbattle1.ms3d'}, cruiser:{file:'borg/bbattle2.ms3d'},
    destroyer:{file:'borg/bbattle3.ms3d'}, heavycarrier:{file:'borg/bbattle41701.ms3d'},
  },
};

function readFixedString(view, offset, length) {
  const bytes = new Uint8Array(view.buffer, view.byteOffset + offset, length);
  const end = bytes.indexOf(0);
  return new TextDecoder('windows-1252').decode(bytes.subarray(0, end < 0 ? length : end)).trim();
}

function parseMilkShape(buffer) {
  const v = new DataView(buffer); let p = 0;
  const need = n => { if (p + n > v.byteLength) throw new Error('Truncated MilkShape model'); };
  const u8=()=>{need(1);return v.getUint8(p++)}, i8=()=>{need(1);return v.getInt8(p++)};
  const u16=()=>{need(2);const x=v.getUint16(p,true);p+=2;return x}, i32=()=>{need(4);const x=v.getInt32(p,true);p+=4;return x};
  const f32=()=>{need(4);const x=v.getFloat32(p,true);p+=4;return x};
  if (readFixedString(v,0,10)!=='MS3D000000') throw new Error('Unsupported model signature');
  p=10; const version=i32(); if(version<3||version>4) throw new Error(`Unsupported MilkShape version ${version}`);
  const vertexCount=u16(), vertices=[];
  for(let i=0;i<vertexCount;i++){u8();vertices.push([f32(),f32(),f32()]);i8();u8()}
  const triangleCount=u16(), triangles=[];
  for(let i=0;i<triangleCount;i++){
    u16();const indices=[u16(),u16(),u16()],normals=[];
    for(let c=0;c<3;c++)normals.push([f32(),f32(),f32()]);
    const s=[f32(),f32(),f32()],t=[f32(),f32(),f32()];u8();u8();triangles.push({indices,normals,s,t,material:0});
  }
  const groupCount=u16();
  for(let g=0;g<groupCount;g++){
    u8();const name=readFixedString(v,p,32);p+=32;const count=u16(),members=[];
    for(let i=0;i<count;i++)members.push(u16());const material=i8();
    for(const ti of members)if(triangles[ti])triangles[ti].material=material;
    void name;
  }
  const materialCount=u16(), materials=[];
  for(let i=0;i<materialCount;i++){
    const name=readFixedString(v,p,32);p+=32;for(let c=0;c<4;c++)f32();
    const diffuse=[];for(let c=0;c<4;c++)diffuse.push(f32());
    for(let c=0;c<8;c++)f32();
    const shininess=f32(),transparency=f32();u8();
    const texture=readFixedString(v,p,128);p+=128;const alpha=readFixedString(v,p,128);p+=128;
    materials.push({name,diffuse,shininess,transparency,texture,alpha});
  }
  if(!vertices.length||!triangles.length)throw new Error('Empty MilkShape model');
  return {vertices,triangles,materials};
}

function textureFor(url) {
  if(!url)return Promise.resolve(null);
  if(!textureCache.has(url))textureCache.set(url,new Promise((resolve,reject)=>{
    const done=texture=>{texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;resolve(texture)};
    if(/\.tga(?:$|\?)/i.test(url))loader.load(url,done,undefined,reject);
    else new THREE.TextureLoader().load(url,done,undefined,reject);
  }));
  return textureCache.get(url);
}

async function loadModel(spec) {
  const key=spec.file;
  if(!modelCache.has(key))modelCache.set(key,(async()=>{
    const response=await fetch(MODEL_ROOT+key);if(!response.ok)throw new Error(`Model unavailable: ${key}`);
    const data=parseMilkShape(await response.arrayBuffer());
    const authored=data.materials.map((m,i)=>{
      const mapped=spec.textures?.[i], embedded=(m.texture||'').replaceAll('\\','/').split('/').pop();
      const filename=mapped||(embedded?key.slice(0,key.lastIndexOf('/')+1)+embedded.replace(/\.bmp$/i,'.tga'):null);
      return textureFor(filename?MODEL_ROOT+filename:null).then(map=>new THREE.MeshStandardMaterial({
        color:new THREE.Color(m.diffuse[0]||.72,m.diffuse[1]||.76,m.diffuse[2]||.8), map,
        metalness:.48,roughness:.42,emissive:0x101820,emissiveIntensity:.12,
        transparent:m.transparency<.995,opacity:Math.max(.2,m.transparency),side:THREE.DoubleSide,
      }));
    });
    const materials=await Promise.all(authored), byMaterial=materials.map(()=>({p:[],n:[],uv:[]}));
    for(const tri of data.triangles){const slot=Math.max(0,Math.min(byMaterial.length-1,tri.material)),out=byMaterial[slot];
      for(let c=0;c<3;c++){const q=data.vertices[tri.indices[c]],n=tri.normals[c];out.p.push(q[0],q[1],q[2]);out.n.push(n[0],n[1],n[2]);out.uv.push(tri.s[c],1-tri.t[c])}}
    const group=new THREE.Group();
    for(let i=0;i<byMaterial.length;i++){const d=byMaterial[i];if(!d.p.length)continue;const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(d.p,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(d.n,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(d.uv,2));geo.computeBoundingSphere();const mesh=new THREE.Mesh(geo,materials[i]);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)}
    const bounds=new THREE.Box3().setFromObject(group),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
    group.position.sub(center);const longest=Math.max(size.x,size.y,size.z)||1;group.scale.setScalar(3.25/longest);
    return group;
  })());
  return modelCache.get(key);
}

export function attachLegacyShipModel(root,faction,type) {
  const spec=MODELS[faction]?.[type];if(!spec)return;
  loadModel(spec).then(model=>{
    if(!root.parent)return;
    const keep=new Set([...root.userData.weapons.map(w=>w.turret),root.userData.shieldMesh,root.userData.cloakMesh]);
    for(const child of [...root.children])if(!keep.has(child)){root.remove(child);child.traverse?.(o=>{o.geometry?.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)if(![...model.children].some(n=>n.material===m))m.dispose()}})}
    root.add(model);
  }).catch(error=>console.warn(`Could not load ${faction} ${type} legacy model; keeping built-in ship.`,error));
}

export function legacyModelManifest(){return Object.fromEntries(Object.entries(MODELS).map(([faction,ships])=>[faction,Object.keys(ships)]))}
