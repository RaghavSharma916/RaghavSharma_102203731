import React from "react";
const PRESETS = [
  "#b66b58",
  "#6b8fb6",
  "#8d6bb6",
  "#6bb67a",
  "#c6a664",
  "#4f4f4f",
  "#ffffff",
  "#7c5741",
];

function NumberInput({ label, value, onChange, min, max }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export default function EditorPanel({ settings, setSettings }) {
  const update = (p) => setSettings({ ...settings, ...p });
  return (
    <aside className="editor-panel">
      <h2>Editor</h2>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Typography</h3>
        <div className="field">
          <label>Font family</label>
          <select
            value={settings.fontFamily}
            onChange={(e) => update({ fontFamily: e.target.value })}
          >
            <option value="Poppins, sans-serif">Poppins</option>
            <option value="Roboto, sans-serif">Roboto</option>
            <option value="Inter, sans-serif">Inter</option>
          </select>
        </div>
        <NumberInput
          label="Font size (px)"
          value={settings.fontSize}
          onChange={(v) => update({ fontSize: v })}
          min={10}
          max={60}
        />
        <div className="field">
          <label>Font weight</label>
          <select
            value={settings.fontWeight}
            onChange={(e) => update({ fontWeight: Number(e.target.value) })}
          >
            <option value={400}>400</option>
            <option value={500}>500</option>
            <option value={600}>600</option>
            <option value={700}>700</option>
          </select>
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Button</h3>
        <NumberInput
          label="Border radius (px)"
          value={settings.buttonRadius}
          onChange={(v) => update({ buttonRadius: v })}
          min={0}
          max={60}
        />
        <div className="field">
          <label>Shadow</label>
          <select
            value={settings.buttonShadow}
            onChange={(e) => update({ buttonShadow: e.target.value })}
          >
            <option value="none">none</option>
            <option value="small">small</option>
            <option value="medium">medium</option>
            <option value="large">large</option>
          </select>
        </div>
        <div className="field">
          <label>Alignment</label>
          <select
            value={settings.buttonAlign}
            onChange={(e) => update({ buttonAlign: e.target.value })}
          >
            <option value="left">left</option>
            <option value="center">center</option>
            <option value="right">right</option>
          </select>
        </div>
        <div className="field">
          <label>Background color</label>
          <input
            type="color"
            value={settings.buttonBg}
            onChange={(e) => update({ buttonBg: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Text color</label>
          <input
            type="color"
            value={settings.buttonText}
            onChange={(e) => update({ buttonText: e.target.value })}
          />
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Gallery / Images</h3>
        <div className="field">
          <label>Image border radius</label>
          <input
            type="number"
            value={settings.imageRadius}
            onChange={(e) => update({ imageRadius: Number(e.target.value) })}
          />
        </div>
        <div className="field">
          <label>Image spacing (px)</label>
          <input
            type="number"
            value={settings.imageSpacing}
            onChange={(e) => update({ imageSpacing: Number(e.target.value) })}
          />
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Layout & Card</h3>
        <div className="field">
          <label>Card corner radius</label>
          <input
            type="number"
            value={settings.cardRadius}
            onChange={(e) => update({ cardRadius: Number(e.target.value) })}
          />
        </div>
        <div className="field">
          <label>Container padding</label>
          <input
            type="number"
            value={settings.containerPadding}
            onChange={(e) =>
              update({ containerPadding: Number(e.target.value) })
            }
          />
        </div>
        <div className="field">
          <label>Section background</label>
          <input
            type="color"
            value={settings.sectionBg}
            onChange={(e) => update({ sectionBg: e.target.value })}
          />
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Stroke / Border</h3>
        <div className="field">
          <label>Stroke color</label>
          <input
            type="color"
            value={settings.strokeColor}
            onChange={(e) => update({ strokeColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Stroke weight (px)</label>
          <input
            type="number"
            value={settings.strokeWeight}
            onChange={(e) => update({ strokeWeight: Number(e.target.value) })}
          />
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>Layout Switching</h3>
        <div className="field">
          <label>Layout</label>
          <select
            value={settings.layout}
            onChange={(e) => update({ layout: e.target.value })}
          >
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile</option>
          </select>
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>3D Model</h3>
        <div className="field">
          <label>Model color</label>
          <input
            type="color"
            value={settings.modelColor}
            onChange={(e) => update({ modelColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Quick swatches</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {PRESETS.map((c) => (
              <div
                key={c}
                title={c}
                onClick={() => update({ modelColor: c, buttonBg: c })}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  background: c,
                  border:
                    settings.modelColor === c
                      ? "3px solid #222"
                      : "1px solid #ccc",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <h3 style={{ color: "#fff" }}>3D Model Parts</h3>
        <div className="field">
          <label>Body Color</label>
          <input
            type="color"
            value={settings.modelBodyColor}
            onChange={(e) => update({ modelBodyColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Trim / Handles Color</label>
          <input
            type="color"
            value={settings.modelTrimColor}
            onChange={(e) => update({ modelTrimColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Top Surface Color</label>
          <input
            type="color"
            value={settings.modelTopColor}
            onChange={(e) => update({ modelTopColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Legs Color</label>
          <input
            type="color"
            value={settings.modelLegColor}
            onChange={(e) => update({ modelLegColor: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Apply swatch to parts</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {PRESETS.map((c) => (
              <div
                key={c}
                title={c}
                onClick={() =>
                  update({
                    modelBodyColor: c,
                    modelTrimColor: c,
                    modelTopColor: c,
                    modelLegColor: c,
                    buttonBg: c,
                  })
                }
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  background: c,
                  border:
                    settings.modelBodyColor === c
                      ? "3px solid #222"
                      : "1px solid #ccc",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>

        <h3 style={{ color: "#fff" }}>Export</h3>
        <div className="field">
          <button
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(settings, null, 2));
              alert("Settings copied to clipboard");
            }}
          >
            Copy JSON
          </button>
        </div>
      </div>
    </aside>
  );
}
