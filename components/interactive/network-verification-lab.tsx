"use client";

import { useMemo, useState } from "react";

type FirewallPolicy = "allow" | "deny";
type GatewayState = "online" | "offline";

type Scenario = {
  source: string;
  destination: string;
  gateway: GatewayState;
  policy: FirewallPolicy;
};

function verifyFlow(scenario: Scenario) {
  const sameNetwork = scenario.source === scenario.destination;
  const trace: { stage: string; detail: string; passed: boolean }[] = [
    { stage: "SOURCE", detail: `Packet enters from VLAN ${scenario.source}.`, passed: true },
    { stage: "SEGMENTATION", detail: sameNetwork ? "Source and destination share a VLAN." : "Traffic crosses VLAN boundaries; Layer 3 routing is required.", passed: true },
  ];

  if (!sameNetwork) {
    trace.push({ stage: "GATEWAY", detail: scenario.gateway === "online" ? "Default gateway is reachable; route lookup can continue." : "Gateway is offline; inter-VLAN path cannot be established.", passed: scenario.gateway === "online" });
  }

  const routeAvailable = sameNetwork || scenario.gateway === "online";
  if (routeAvailable) {
    trace.push({ stage: "FIREWALL", detail: scenario.policy === "allow" ? "Policy permits this flow." : "Policy denies this flow.", passed: scenario.policy === "allow" });
  }

  const permitted = routeAvailable && (sameNetwork || scenario.policy === "allow");
  trace.push({ stage: "DESTINATION", detail: permitted ? `Flow reaches VLAN ${scenario.destination}.` : "Destination is not reachable under the selected conditions.", passed: permitted });

  const assertions = [
    { label: "Source segment identified", passed: true },
    { label: "Required gateway available", passed: routeAvailable },
    { label: "Firewall policy permits flow", passed: sameNetwork || scenario.policy === "allow" },
    { label: "End-to-end reachability", passed: permitted },
  ];

  return { trace, assertions, permitted, sameNetwork };
}

export function NetworkVerificationLab() {
  const [scenario, setScenario] = useState<Scenario>({ source: "10", destination: "20", gateway: "online", policy: "allow" });
  const result = useMemo(() => verifyFlow(scenario), [scenario]);
  const update = <K extends keyof Scenario>(key: K, value: Scenario[K]) => setScenario((current) => ({ ...current, [key]: value }));

  return (
    <section className="blood-verification" aria-labelledby="blood-verification-title">
      <div className="blood-module-head">
        <div><p className="eyebrow">MODEL CHECKING / 02</p><h2 id="blood-verification-title">Network Verification Lab</h2></div>
        <span className="blood-module-status"><i /> LIVE EVALUATION</span>
      </div>
      <p className="blood-map-intro">Change the network conditions. The evaluator traces the flow and checks each invariant again — a compact demonstration of how I reason about connectivity and policy.</p>
      <div className="blood-lab-layout">
        <div className="blood-lab-controls">
          <label>Source VLAN<select value={scenario.source} onChange={(event) => update("source", event.target.value)}><option value="10">VLAN 10 · USERS</option><option value="20">VLAN 20 · SERVERS</option><option value="30">VLAN 30 · MANAGEMENT</option></select></label>
          <label>Destination VLAN<select value={scenario.destination} onChange={(event) => update("destination", event.target.value)}><option value="10">VLAN 10 · USERS</option><option value="20">VLAN 20 · SERVERS</option><option value="30">VLAN 30 · MANAGEMENT</option></select></label>
          <label>Gateway state<select value={scenario.gateway} onChange={(event) => update("gateway", event.target.value as GatewayState)}><option value="online">Online</option><option value="offline">Offline</option></select></label>
          <label>Firewall policy<select value={scenario.policy} onChange={(event) => update("policy", event.target.value as FirewallPolicy)}><option value="allow">Allow</option><option value="deny">Deny</option></select></label>
          <button className="blood-reset" type="button" onClick={() => setScenario({ source: "10", destination: "20", gateway: "online", policy: "allow" })}>RESET SCENARIO ↺</button>
        </div>
        <div className="blood-lab-result" aria-live="polite">
          <div className={result.permitted ? "blood-verdict pass" : "blood-verdict fail"}>
            <span>{result.permitted ? "FLOW PERMITTED" : "FLOW BLOCKED"}</span>
            <strong>{result.permitted ? "PASS" : "FAIL"}</strong>
          </div>
          <div className="blood-trace">
            {result.trace.map((step, index) => (
              <div className={step.passed ? "blood-trace-step pass" : "blood-trace-step fail"} key={step.stage}>
                <span className="blood-trace-number">0{index + 1}</span>
                <div><strong>{step.stage}</strong><p>{step.detail}</p></div>
                <b>{step.passed ? "✓" : "×"}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="blood-assertions">
        <div className="blood-assertions-head"><span>REFINEMENT CHECKS</span><span>{result.assertions.filter((item) => item.passed).length}/{result.assertions.length} PASSED</span></div>
        {result.assertions.map((item) => <div className="blood-assertion" key={item.label}><span>{item.label}</span><strong className={item.passed ? "pass-text" : "fail-text"}>{item.passed ? "PASS" : "FAIL"}</strong></div>)}
      </div>
      <p className="blood-lab-disclaimer">SIMULATION ONLY · Assumes VLANs are configured, endpoints are addressed correctly, and no additional ACL/NAT/routing rules exist. Not a substitute for validating a real device configuration.</p>
    </section>
  );
}
