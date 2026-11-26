import React from 'react'
import { COLOR_PRESETS, RIBBON_PRESETS } from '../data/templates'

export default function ColorPicker({
  boxColor,
  setBoxColor,
  ribbonColor,
  setRibbonColor
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Box Color Selection */}
      <div>
        <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Gift Box Color:</span>
          <span style={{ fontSize: '0.8rem', color: '#888' }}>{boxColor}</span>
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                setBoxColor(preset.box)
                setRibbonColor(preset.ribbon)
              }}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: preset.box,
                border: boxColor.toLowerCase() === preset.box.toLowerCase() ? '3px solid #33213a' : '2px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
              title={`${preset.name} (Box: ${preset.box}, Ribbon: ${preset.ribbon})`}
              aria-label={`Select ${preset.name} theme`}
            />
          ))}
          {/* Custom Color Input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <input
              type="color"
              value={boxColor}
              onChange={(e) => setBoxColor(e.target.value)}
              style={{
                width: '38px',
                height: '38px',
                padding: '2px',
                borderRadius: '50%',
                border: '2px solid #ffffff',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
              }}
              title="Custom Box Color"
              aria-label="Pick custom box color"
            />
            <span style={{ fontSize: '0.8rem', color: '#666' }}>Custom</span>
          </div>
        </div>
      </div>

      {/* Ribbon Color Selection */}
      <div>
        <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Ribbon & Bow Color:</span>
          <span style={{ fontSize: '0.8rem', color: '#888' }}>{ribbonColor}</span>
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          {RIBBON_PRESETS.map((ribbon) => (
            <button
              key={ribbon.name}
              type="button"
              onClick={() => setRibbonColor(ribbon.color)}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: ribbon.color,
                border: ribbonColor.toLowerCase() === ribbon.color.toLowerCase() ? '3px solid #33213a' : '2px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
              title={ribbon.name}
              aria-label={`Select ${ribbon.name} ribbon`}
            />
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <input
              type="color"
              value={ribbonColor}
              onChange={(e) => setRibbonColor(e.target.value)}
              style={{
                width: '34px',
                height: '34px',
                padding: '2px',
                borderRadius: '50%',
                border: '2px solid #ffffff',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
              }}
              title="Custom Ribbon Color"
              aria-label="Pick custom ribbon color"
            />
            <span style={{ fontSize: '0.8rem', color: '#666' }}>Custom</span>
          </div>
        </div>
      </div>
    </div>
  )
}
