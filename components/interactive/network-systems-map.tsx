"use client";

import { useState } from "react";

type NetworkSystemsMapProps = {
  domains: string[];
  focus: string[];
  goals: string[];
};

const nodeDetails = [
  { id: "switching", label: "Switching", group: "FOUNDATION", description: "Layer 2 segmentation, VLAN membership, trunk links, and the boundaries between broadcast domains.", effects: ["Net.Read", "Topology.Inspect"], connects: ["routing", "security"] },
  { id: "routing", label: "Routing", group: "CONNECTIVITY", description: "Inter-VLAN routing, gateways, route selection, and the path a packet takes between networks.", effects: ["Route.Resolve", "Net.Trace"], connects: ["switching", "security", "infrastructure"] },
  { id: "security", label: "Network security", group: "CONTROL", description: "Firewall policy, traffic inspection, access boundaries, and validating whether a flow should be allowed.", effects: ["Policy.Evaluate", "Flow.Verify"], connects: ["switching", "routing", "infrastructure"] },
  { id: "infrastructure", label: "Infrastructure", group: "PLATFORM", description: "The services and compute environments that depend on reliable network paths and controlled access.", effects: ["Service.Map", "Dependency.Check"], connects: ["routing", "security"] },
];

export function NetworkSystemsMap({ domains, focus, goals }: NetworkSystemsMapProps) {
  const [activeId, setActiveId] = useState("routing");
  const active = nodeDetails.find((node) => node.id === activeId) ?? nodeDetails[1];
  const nodeNames = nodeDetails.map((node) => node.label.toLowerCase());
  const matchedFocus = focus.filter((item) => nodeNames.some((name) => item.toLowerCase().includes(name.split(" ")[0])));
  const related = active.connects.map((id) => nodeDetails.find((node) => node.id === id)?.label).filter(Boolean);

  return (
    <section className="blood-map" aria-labelledby="blood-map-title">
      <div className="blood-module-head">
        <div><p className="eyebrow">INTERACTIVE SYSTEM MODEL / 01</p><h2 id="blood-map-title">Network Systems Map</h2></div>
        <span className="blood-module-status"><i /> MODEL READY</span>
      </div>
      <p className="blood-map-intro">Select a system to inspect its responsibility, dependencies, and the operations it exposes. The map models how the domains work together — not a claim of production configuration.</p>
      <div className="blood-map-layout">
        <div className="blood-map-visual" aria-label="Interactive network systems diagram">
          <svg className="blood-map-lines" viewBox="0 0 600 360" role="img" aria-label="Connections between switching, routing, security, and infrastructure">
            <path d="M145 92 L300 180 L455 92 M300 180 L145 268 M300 180 L455 268" />
            <path d="M145 92 L455 268 M455 92 L145 268" className="blood-map-lines-secondary" />
          </svg>
          {nodeDetails.map((node, index) => (
            <button
              className={activeId === node.id ? "blood-map-node active" : "blood-map-node"}
              data-node={node.id}
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={activeId === node.id}
            >
              <span className="blood-node-index">0{index + 1}</span>
              <strong>{node.label}</strong>
              <small>{node.group}</small>
            </button>
          ))}
          <div className="blood-map-core"><span>KAW</span><small>SYSTEM<br/>MODEL</small></div>
        </div>
        <aside className="blood-map-inspector" aria-live="polite">
          <p className="eyebrow">NODE INSPECTOR / {String(nodeDetails.findIndex((node) => node.id === active.id) + 1).padStart(2, "0")}</p>
          <h3>{active.label}</h3>
          <p>{active.description}</p>
          <div className="blood-inspector-block"><span>EXPOSED EFFECTS</span><div>{active.effects.map((effect) => <code key={effect}>{effect}</code>)}</div></div>
          <div className="blood-inspector-block"><span>CONNECTED SYSTEMS</span><strong>{related.join(" / ")}</strong></div>
        </aside>
      </div>
      <div className="blood-map-foot">
        <span>DOMAINS IN PROFILE: {domains.length}</span>
        <span>ACTIVE LEARNING: {focus.length}</span>
        <span>CAREER DIRECTION: {goals.length}</span>
      </div>
      {matchedFocus.length > 0 ? <p className="blood-map-note">Related focus areas: {matchedFocus.join(" · ")}</p> : null}
    </section>
  );
}
