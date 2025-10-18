import React, { useState } from 'react'

const GROUPS = [
  {
    id: 'body',
    title: '1. Body',
    subtitle: 'Main panels and doors',
    presets: ['#d9d5d2','#c6a664','#7c5741','#4f4f4f','#ffffff']
  },
  {
    id: 'trim',
    title: '2. Trim / Handles',
    subtitle: 'Handles and trim finish',
    presets: ['#b68a4a','#c6c6c6','#000000','#8d6bb6','#b66b58']
  },
  {
    id: 'top',
    title: '3. Top Surface',
    subtitle: 'Counter / top material',
    presets: ['#ffffff','#e6e6e6','#bdbdbd','#f5f0ea','#d9d5d2']
  },
  {
    id: 'legs',
    title: '4. Legs',
    subtitle: 'Legs and base',
    presets: ['#1f1f1f','#4f4f4f','#b68a4a','#ffffff']
  }
]

export default function OptionsPanel({settings, setSettings}){
  const [open, setOpen] = useState('body')

  const setPartColor = (part, color) => {
    const map = {
      body: 'modelBodyColor',
      trim: 'modelTrimColor',
      top: 'modelTopColor',
      legs: 'modelLegColor'
    }
    setSettings({...settings, [map[part]]: color, buttonBg: color })
  }

  return (
    <aside style={{width:340, background:'#fff', borderRadius:8, padding:12, boxShadow:'0 6px 18px rgba(0,0,0,0.06)'}}>
      <div style={{position:'sticky',top:0,background:'#fff',paddingBottom:8,marginBottom:8}}>
        <img src="/images/cabinet1.png" alt="reference" style={{width:'100%',borderRadius:6,border:'1px solid #f0f0f0'}} />
      </div>
      <div style={{fontWeight:600, marginBottom:8}}>Cabinet Box</div>
      <div style={{color:'#666', fontSize:13, marginBottom:12}}>Customize your Cabinet</div>
      <div style={{maxHeight:420, overflowY:'auto', paddingRight:6}}>
        {GROUPS.map(g => (
          <div key={g.id} style={{marginBottom:10, borderRadius:6, overflow:'hidden', border: open===g.id ? '1px solid #eee' : '1px solid transparent'}}>
            <div onClick={()=>setOpen(open===g.id?null:g.id)} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', cursor:'pointer', background: open===g.id ? '#fbf7f6' : 'transparent'}}>
              <div>
                <div style={{fontSize:14, fontWeight:600}}>{g.title}</div>
                <div style={{fontSize:12, color:'#777'}}>{g.subtitle}</div>
              </div>
              <div style={{fontSize:18, color:'#999'}}>{open===g.id ? '−' : '+'}</div>
            </div>
            {open===g.id && (
              <div style={{padding:12, background:'#fff'}}>
                <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
                  {g.presets.map(c => (
                    <button key={c} onClick={()=>setPartColor(g.id, c)} style={{width:36,height:36,borderRadius:18,background:c,border: ( (g.id==='body' && settings.modelBodyColor===c) || (g.id==='trim' && settings.modelTrimColor===c) || (g.id==='top' && settings.modelTopColor===c) || (g.id==='legs' && settings.modelLegColor===c) ) ? '3px solid #333' : '1px solid #ddd', cursor:'pointer'}} />
                  ))}
                </div>
                <div style={{marginTop:10}}>
                  <label style={{fontSize:12,color:'#666'}}>Custom color</label>
                  <input type="color" value={ g.id==='body' ? settings.modelBodyColor : g.id==='trim' ? settings.modelTrimColor : g.id==='top' ? settings.modelTopColor : settings.modelLegColor } onChange={e=>setPartColor(g.id, e.target.value)} style={{width:'100%', marginTop:6, height:36, borderRadius:6, border:'1px solid #eee'}} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{marginTop:12, borderTop:'1px solid #f0f0f0', paddingTop:12}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{fontWeight:600}}>Product Price</div>
          <div style={{fontWeight:700}}>₹1200</div>
        </div>
        <div style={{display:'flex', gap:8, marginTop:10}}>
          <button style={{flex:1, background:'#b66b58', color:'#fff', padding:10, borderRadius:8, border:'none'}}>Add to cart</button>
          <button style={{flex:1, background:'#fff', color:'#000', padding:10, borderRadius:8, border:'1px solid #eee'}}>Buy now</button>
        </div>
      </div>
    </aside>
  )
}
