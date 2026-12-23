"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

type LabTab = "effects" | "network" | "terminal";

const terminalCommands: Record<string, string> = {
  help: "Available commands: help, about, projects, network, blood, clear",
  about: "KAW / Network & Infrastructure\nAn engineer's field journal. Built around observing, testing, and verifying systems.",
  projects: "PROJECT INDEX\n01  Network Log Analysis & Threat Detection\n02  Homelab / Virtual Network Experiments\nUse the Projects archive for full case files.",
  network: "NETWORK MAP\nCLIENT ── VLAN 10 ── CORE ── FIREWALL ── WAN\nTry the Network Lab panel to change the policy and inspect the path.",
  blood: "BLOOD CONCEPTS\nTyped effects · Refinement types · Safe systems · Incremental verification\nThis portfolio demonstrates the ideas; it does not execute the Blood compiler.",
};

export function InteractiveFieldLab() {
  const [tab, setTab] = useState<LabTab>("effects");
  const [needsNet, setNeedsNet] = useState(true);
  const [needsFs, setNeedsFs] = useState(false);
  const [allowNet, setAllowNet] = useState(true);
  const [allowFs, setAllowFs] = useState(false);
  const [firewall, setFirewall] = useState<"allow" | "deny">("allow");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>(["KAW FIELD TERMINAL 0.2", "Type help to explore this portfolio."]);

  const missing = useMemo(() => [
    ...(needsNet && !allowNet ? ["Net"] : []),
    ...(needsFs && !allowFs ? ["Fs"] : []),
  ], [needsNet, needsFs, allowNet, allowFs]);

  const routeAllowed = firewall === "allow";

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = terminalInput.trim().toLowerCase();
    if (!command) return;
    const output = command === "clear" ? [] : [terminalCommands[command] ?? `Command not found: ${command}. Type help for available commands.`];
    setTerminalHistory((history) => command === "clear" ? ["KAW FIELD TERMINAL 0.2"] : [...history, `kaw@field:~$ ${command}`, ...output]);
    setTerminalInput("");
  }

  return (
    <section className="field-lab" id="field-lab">
      <div className="field-lab-topline"><span>05 / INTERACTIVE FIELD LAB</span><span>BUILT TO BE EXPLORED ↘</span></div>
      <div className="field-lab-heading">
        <div>
          <p className="field-lab-kicker">A SMALL SYSTEM, OPEN FOR INSPECTION</p>
          <h2>Don&apos;t just<br/><em>read the signal.</em></h2>
        </div>
        <p className="field-lab-intro">A hands-on corner of the portfolio. Change a rule, run a check, and see how the system responds. Inspired by safe systems design and the ideas behind Blood.</p>
      </div>

      <div className="field-lab-concepts">
        <article><span>01 / EFFECTS</span><strong>Declare what a function needs.</strong><p>Make capabilities explicit instead of hiding side effects.</p></article>
        <article><span>02 / REFINEMENT</span><strong>Prove a value is in bounds.</strong><p>Turn assumptions into constraints that can be checked.</p></article>
        <article><span>03 / FEEDBACK</span><strong>Verify the smallest change.</strong><p>Fast feedback makes experimentation safer.</p></article>
      </div>

      <div className="field-console">
        <div className="field-console-bar">
          <div className="field-console-dots"><i/><i/><i/></div>
          <span>KAW / SANDBOX_001</span>
          <span className="field-console-live">● INTERACTIVE</span>
        </div>
        <div className="field-console-tabs" role="tablist" aria-label="Interactive lab modules">
          <button type="button" role="tab" aria-selected={tab === "effects"} className={tab === "effects" ? "active" : ""} onClick={() => setTab("effects")}>01 — EFFECT CHECK</button>
          <button type="button" role="tab" aria-selected={tab === "network"} className={tab === "network" ? "active" : ""} onClick={() => setTab("network")}>02 — NETWORK PATH</button>
          <button type="button" role="tab" aria-selected={tab === "terminal"} className={tab === "terminal" ? "active" : ""} onClick={() => setTab("terminal")}>03 — TERMINAL</button>
        </div>

        {tab === "effects" && <div className="field-module">
          <div className="field-module-copy">
            <span className="field-module-index">MODULE / TYPED EFFECTS</span>
            <h3>What is this function allowed to do?</h3>
            <p>Toggle the capabilities a function declares, then decide which capabilities the environment grants. A mismatch is caught before the function can run.</p>
            <div className="field-toggles">
              <div><label>Function requires</label><button type="button" className={needsNet ? "on" : ""} onClick={() => setNeedsNet(!needsNet)}>Net <b>{needsNet ? "ON" : "OFF"}</b></button><button type="button" className={needsFs ? "on" : ""} onClick={() => setNeedsFs(!needsFs)}>Fs <b>{needsFs ? "ON" : "OFF"}</b></button></div>
              <div><label>Environment grants</label><button type="button" className={allowNet ? "on" : ""} onClick={() => setAllowNet(!allowNet)}>Net <b>{allowNet ? "ON" : "OFF"}</b></button><button type="button" className={allowFs ? "on" : ""} onClick={() => setAllowFs(!allowFs)}>Fs <b>{allowFs ? "ON" : "OFF"}</b></button></div>
            </div>
          </div>
          <div className="field-code-panel">
            <div className="field-code-head"><span>example.blood</span><span>ILLUSTRATIVE SYNTAX</span></div>
            <pre><code><span className="code-muted">// Capability contract</span>{"\n"}<span className="code-purple">fn</span> <span className="code-yellow">fetch_status</span>(){"\n"}  <span className="code-purple">needs</span> {"{"}{needsNet ? <span className="code-blue">Net</span> : <span className="code-muted">no Net</span>}{needsFs ? <>, <span className="code-blue">Fs</span></> : null}{"}"}{"\n"}{"{"}{"\n"}  <span className="code-purple">let</span> status = <span className="code-yellow">request</span>(endpoint);{"\n"}  <span className="code-purple">return</span> status;{"\n"}{"}"}</code></pre>
            <div className={missing.length ? "field-check-result denied" : "field-check-result passed"}><span>{missing.length ? "× CONTRACT NOT SATISFIED" : "✓ CONTRACT SATISFIED"}</span><strong>{missing.length ? `Missing capability: ${missing.join(", ")}` : "All declared capabilities are granted."}</strong><small>{missing.length ? "Grant the missing capability or change the function contract." : "In a real compiler, this is a static check — no request is executed here."}</small></div>
          </div>
        </div>}

        {tab === "network" && <div className="field-module network-module">
          <div className="field-module-copy">
            <span className="field-module-index">MODULE / POLICY SIMULATOR</span>
            <h3>Does the packet make it through?</h3>
            <p>Flip the firewall rule and inspect the simulated path from a client VLAN to an external service.</p>
            <div className="field-toggles"><div><label>Firewall policy</label><button type="button" className={routeAllowed ? "on" : "danger-on"} onClick={() => setFirewall(routeAllowed ? "deny" : "allow")}>{routeAllowed ? "ALLOW" : "DENY"} <b>↻</b></button></div></div>
            <p className="field-disclaimer">SIMULATION ONLY · No real network traffic is sent.</p>
          </div>
          <div className="network-diagram">
            <div className="network-nodes">
              <div className="network-node"><span>01</span><strong>CLIENT</strong><small>192.168.10.20</small></div>
              <div className="network-link"><i/></div>
              <div className="network-node"><span>02</span><strong>CORE SWITCH</strong><small>VLAN 10</small></div>
              <div className="network-link"><i/></div>
              <div className={"network-node firewall-node " + (routeAllowed ? "node-pass" : "node-block")}><span>03</span><strong>FIREWALL</strong><small>POLICY / {firewall.toUpperCase()}</small></div>
              <div className="network-link"><i/></div>
              <div className={"network-node " + (routeAllowed ? "node-pass" : "node-muted")}><span>04</span><strong>WAN</strong><small>203.0.113.10</small></div>
            </div>
            <div className={routeAllowed ? "network-verdict pass" : "network-verdict block"}><strong>{routeAllowed ? "PATH PERMITTED" : "TRAFFIC BLOCKED"}</strong><span>{routeAllowed ? "Packet passes the configured policy." : "Firewall denies the session. Packet stops here."}</span></div>
          </div>
        </div>}

        {tab === "terminal" && <div className="terminal-module">
          <div className="terminal-output" aria-live="polite">{terminalHistory.map((line, index) => <pre key={index}>{line}</pre>)}</div>
          <form className="terminal-input-row" onSubmit={runCommand}><label htmlFor="field-terminal-input">kaw@field:~$</label><input id="field-terminal-input" value={terminalInput} onChange={(event) => setTerminalInput(event.target.value)} placeholder="type a command..." autoComplete="off" spellCheck={false}/><button type="submit">RUN ↵</button></form>
          <p className="terminal-hint">TRY: help · about · projects · network · blood · clear</p>
        </div>}
        <div className="field-console-foot"><span>EXPERIMENTAL INTERFACE / 001</span><span>OBSERVE → MODIFY → VERIFY</span></div>
      </div>
      <p className="field-lab-note">The concepts here are educational demonstrations inspired by Blood&apos;s published design ideas. This is not the Blood compiler or a Blood runtime.</p>
    </section>
  );
}
