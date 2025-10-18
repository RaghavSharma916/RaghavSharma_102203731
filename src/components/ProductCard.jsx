import React from 'react'
import ModelViewer from './ModelViewer'
import OptionsPanel from './OptionsPanel'

export default function ProductCard({settings, setSettings}){
  return (
    <div style={{display:'flex', gap:16, alignItems:'flex-start'}}>
      <div style={{width:72, display:'flex', flexDirection:'column', gap:8}}>
        <img src="/images/cabinet1.png" style={{width:64, height:64, objectFit:'cover', borderRadius:6, cursor:'pointer'}} alt="t1"/>
      </div>

      <div style={{flex:1, display:'flex', justifyContent:'center', alignItems:'center', position:'relative'}}>
        <ModelViewer settings={settings} />
        <div style={{position:'absolute', left:20, bottom:20, display:'flex', flexDirection:'column', gap:8}}>
          <button style={{width:40,height:40,borderRadius:8,border:'1px solid #eee',background:'#fff'}}>⤢</button>
          <button style={{width:40,height:40,borderRadius:8,border:'1px solid #eee',background:'#fff'}}>🔍</button>
          <button style={{width:40,height:40,borderRadius:8,border:'1px solid #eee',background:'#fff'}}>+</button>
        </div>
      </div>

      <OptionsPanel settings={settings} setSettings={setSettings} />
    </div>
  )
}
