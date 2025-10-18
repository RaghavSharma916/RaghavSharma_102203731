
import React, { useState } from 'react'
import EditorPanel from './components/EditorPanel'
import Preview from './components/Preview'
import './styles.css'

// ✅ Default settings according to PDF specification
const defaultSettings = {
  // Typography
  fontFamily: 'Poppins',
  fontWeight: 500,
  fontSize: 16,
  textColor: '#ffffff',

  // Button
  buttonRadius: 8,
  buttonShadow: 'medium',
  buttonAlign: 'center',
  buttonBg: '#ff6b00',
  buttonText: '#ffffff',

  // Gallery / Image
  galleryAlign: 'center',
  imageSpacing: 12,
  imageRadius: 8,

  // General Layout
  cardRadius: 12,
  containerPadding: 20,
  sectionBg: '#151515',

  // Stroke / Border
  strokeColor: '#333333',
  strokeWeight: 1,

  // Layout Switching
  activeLayout: 'layout1'
}

export default function App() {
  const [settings, setSettings] = useState(defaultSettings)

  return (
    <div className="app-container">
      <div className="side-panel">
        <EditorPanel settings={settings} setSettings={setSettings} />
      </div>
      <div className="preview-area">
        <Preview settings={settings} setSettings={setSettings} />
      </div>
    </div>
  )
}
