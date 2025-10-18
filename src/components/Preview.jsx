import React from 'react'
import ProductCard from './ProductCard'
export default function Preview({settings, setSettings}){return(<main className={`preview ${settings.layout}`} style={{padding:settings.containerPadding}}><div className="preview-inner" style={{background:settings.sectionBg,border:`${settings.strokeWeight}px solid ${settings.strokeColor}`,borderRadius:settings.cardRadius}}><ProductCard settings={settings} setSettings={setSettings}/></div></main>)}
