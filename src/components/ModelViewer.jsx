import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function applyColorsToScene(scene, colors) {
  scene.traverse(obj => {
    if (!obj.isMesh) return
    const name = (obj.name || '').toLowerCase()
    // inspect original material properties if available
    const orig = obj.material || {}
    const origMetal = typeof orig.metalness === 'number' ? orig.metalness : 0
    // Decide which part this mesh likely is
    if (name.includes('handle') || name.includes('knob') || name.includes('trim') || name.includes('pull') || origMetal > 0.5) {
      obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.trim), metalness: Math.max(origMetal, 0.6), roughness: 0.25 })
    } else if (name.includes('top') || name.includes('counter') || name.includes('marble') || name.includes('surface')) {
      obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.top), metalness: 0.2, roughness: 0.6 })
    } else if (name.includes('leg') || name.includes('base')) {
      obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.leg), metalness: 0.6, roughness: 0.3 })
    } else if (name.includes('body') || name.includes('panel') || name.includes('door') || name.includes('drawer')) {
      obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.body), metalness: 0.05, roughness: 0.7 })
    } else {
      // fallback: if original material was metallic, treat as trim, else body
      if (origMetal > 0.2) {
        obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.trim), metalness: Math.max(origMetal,0.5), roughness: 0.3 })
      } else {
        obj.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.body), metalness: 0.05, roughness: 0.7 })
      }
    }
    obj.castShadow = true
    obj.receiveShadow = true
  })
}

function Model({url, colors}){
  const { scene } = useGLTF(url)
  const cloned = scene.clone(true)
  applyColorsToScene(cloned, colors)
  return <primitive object={cloned} />
}

export default function ModelViewer({settings}){
  const colors = { body: settings.modelBodyColor, trim: settings.modelTrimColor, top: settings.modelTopColor, leg: settings.modelLegColor }
  return (
    <div style={{width:'100%',maxWidth:680,height:360,borderRadius:8,overflow:'hidden',background:'#f6f6f6',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <Canvas shadows camera={{position:[3,1.5,3],fov:35}}>
        <ambientLight intensity={0.6}/>
        <directionalLight position={[5,5,5]} intensity={0.8} castShadow />
        <Suspense fallback={null}><Model url={'/models/Buffet.glb'} colors={colors}/></Suspense>
        <OrbitControls enablePan enableZoom />
      </Canvas>
    </div>
  )
}
