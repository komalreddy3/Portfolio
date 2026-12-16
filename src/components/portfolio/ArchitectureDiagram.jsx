import React from "react";

/**
 * Clean, lightweight architectural flow diagrams for backend and healthcare systems.
 * Avoids decorative clutter while communicating real service boundaries and data flow.
 */
export default function ArchitectureDiagram({ type }) {
  if (type === "dicom") {
    return (
      <div className="arch-diagram" role="img" aria-label="DICOM processing and GCP Pub/Sub workflow diagram">
        <div className="arch-diagram-head">
          <span className="arch-label">SYSTEM FLOW · MEDICAL IMAGING</span>
          <span className="arch-runtime">Docker Swarm</span>
        </div>
        <div className="arch-nodes arch-nodes-4">
          <div className="arch-node">
            <span className="arch-node-tag">INGEST</span>
            <strong>Orthanc</strong>
            <span>DICOM Store</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node accent">
            <span className="arch-node-tag">EVENTS</span>
            <strong>GCP Pub/Sub</strong>
            <span>Async Topics</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node">
            <span className="arch-node-tag">WORKERS</span>
            <strong>Node / Python</strong>
            <span>Processing</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node teal">
            <span className="arch-node-tag">VIEWER</span>
            <strong>OHIF</strong>
            <span>Clinical UI</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "hl7") {
    return (
      <div className="arch-diagram" role="img" aria-label="HL7 V2 interoperability and isolated AI service diagram">
        <div className="arch-diagram-head">
          <span className="arch-label">INTEGRATION BOUNDARY · HL7 &amp; AI</span>
          <span className="arch-runtime">Service Isolation</span>
        </div>
        <div className="arch-nodes arch-nodes-3">
          <div className="arch-node">
            <span className="arch-node-tag">EXTERNAL</span>
            <strong>HMS / LIS</strong>
            <span>HL7 V2 Messages</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">↔</span>
          <div className="arch-node accent">
            <span className="arch-node-tag">ADAPTER</span>
            <strong>Integration Layer</strong>
            <span>Parse &amp; Route</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node teal">
            <span className="arch-node-tag">DEDICATED</span>
            <strong>AI Service</strong>
            <span>OpenAI APIs</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "k8s") {
    return (
      <div className="arch-diagram" role="img" aria-label="Kubernetes event watcher and NATS Pub-Sub diagram">
        <div className="arch-diagram-head">
          <span className="arch-label">EVENT PIPELINE · GO &amp; KUBERNETES</span>
          <span className="arch-runtime">Helm / Cobra CLI</span>
        </div>
        <div className="arch-nodes arch-nodes-3">
          <div className="arch-node">
            <span className="arch-node-tag">CLUSTER</span>
            <strong>K8s Watcher</strong>
            <span>Go Event Stream</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node accent">
            <span className="arch-node-tag">BROKER</span>
            <strong>NATS Pub-Sub</strong>
            <span>Event Bus</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node teal">
            <span className="arch-node-tag">ACTION</span>
            <strong>Orchestrator</strong>
            <span>Remediation &amp; Notify</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "attendance") {
    return (
      <div className="arch-diagram" role="img" aria-label="Attendance-go service architecture diagram">
        <div className="arch-diagram-head">
          <span className="arch-label">SERVICE ARCHITECTURE · GO BACKEND</span>
          <span className="arch-runtime">Docker &amp; Kubernetes</span>
        </div>
        <div className="arch-nodes arch-nodes-4">
          <div className="arch-node">
            <span className="arch-node-tag">ROUTER</span>
            <strong>Gorilla Mux</strong>
            <span>REST Endpoints</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node accent">
            <span className="arch-node-tag">AUTH</span>
            <strong>JWT + CORS</strong>
            <span>Role Middleware</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node">
            <span className="arch-node-tag">DI</span>
            <strong>Wire</strong>
            <span>Service Graph</span>
          </div>
          <span className="arch-arrow" aria-hidden="true">→</span>
          <div className="arch-node teal">
            <span className="arch-node-tag">STORAGE</span>
            <strong>PostgreSQL</strong>
            <span>Go-PG ORM</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
