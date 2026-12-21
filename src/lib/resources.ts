import type { Resource } from "./categories";

/**
 * Curated catalog of real, publicly reachable cybersecurity learning and
 * research resources.
 *
 * `origin` semantics:
 *  - "verified" : official / established primary sources (standards bodies,
 *                 vendor documentation, well known research organisations).
 *  - "sample"   : real but community / entry level references that are
 *                 included as starter material and are not independently
 *                 vetted. Every entry still links to a genuine live source.
 *
 * No synthetic URLs are used here.
 */
export const RESOURCES: Resource[] = [
  // ---------------------------------------------------------------- Threat Intelligence
  {
    id: "ti-mitre-attack",
    title: "MITRE ATT&CK Knowledge Base",
    description:
      "The canonical knowledge base of adversary tactics and techniques used to plan, execute and evaluate real-world cyber attacks.",
    category: "Threat Intelligence",
    source: "MITRE",
    url: "https://attack.mitre.org/",
    origin: "verified",
    tags: ["att&ck", "ttp", "framework", "adversary"],
  },
  {
    id: "ti-mitre-attack-data",
    title: "MITRE ATT&CK Data and Tools",
    description:
      "Official machine-readable ATT&CK data (STIX/TAXII), Navigator, and the tooling used to map and model adversary behaviour.",
    category: "Threat Intelligence",
    source: "MITRE",
    url: "https://attack.mitre.org/resources/attack-data-and-tools/",
    origin: "verified",
    tags: ["stix", "taxii", "navigator", "datasets"],
  },
  {
    id: "ti-mitre-atlas",
    title: "MITRE ATLAS (Adversarial Threat Landscape for AI)",
    description:
      "Knowledge base of threat techniques targeting AI systems, covering prompt injection, model extraction and data poisoning.",
    category: "Threat Intelligence",
    source: "MITRE",
    url: "https://atlas.mitre.org/",
    origin: "verified",
    tags: ["ai", "adversarial ml", "threats", "atlas"],
  },
  {
    id: "ti-mitre-cti",
    title: "MITRE Cyber Threat Intelligence (cti) Repository",
    description:
      "STIX/TAXII community repository with ATT&CK-mapped threat actor and malware intelligence for building your own feeds.",
    category: "Threat Intelligence",
    source: "GitHub / MITRE",
    url: "https://github.com/mitre/cti",
    origin: "verified",
    tags: ["cti", "stix", "indicators", "github"],
  },
  {
    id: "ti-unit42",
    title: "Unit 42 Threat Research",
    description:
      "Vendor research blog publishing new malware families, targeted-industry campaigns and detailed reverse engineering write-ups.",
    category: "Threat Intelligence",
    source: "Palo Alto Networks",
    url: "https://unit42.paloaltonetworks.com/",
    origin: "verified",
    tags: ["malware", "campaigns", "reverse engineering", "research"],
  },
  {
    id: "ti-we-live-security",
    title: "WeLiveSecurity Threat Research",
    description:
      "In-depth threat research feeds covering ransomware, infostealers and nation-state activity from ESET analysts.",
    category: "Threat Intelligence",
    source: "ESET",
    url: "https://www.welivesecurity.com/en/threat-research/",
    origin: "verified",
    tags: ["ransomware", "infostealer", "analysis"],
  },
  {
    id: "ti-securelist",
    title: "Securelist Threat Research",
    description:
      "Kaspersky's research portal with detailed technical analyses of mobile, industrial and APT malware.",
    category: "Threat Intelligence",
    source: "Kaspersky",
    url: "https://securelist.com/",
    origin: "verified",
    tags: ["apt", "mobile", "malware", "analysis"],
  },
  {
    id: "ti-checkpoint-research",
    title: "Check Point Research",
    description:
      "Threat research on zero-days, exploit chains and emerging attack techniques, with hands-on exploitation write-ups.",
    category: "Threat Intelligence",
    source: "Check Point",
    url: "https://research.checkpoint.com/",
    origin: "verified",
    tags: ["zero-day", "exploit chain", "research"],
  },
  {
    id: "ti-elastic-detection-rules",
    title: "Elastic Detection Rules Repository",
    description:
      "Open detection content for Elastic Security, useful for building hunting queries and detection-as-code pipelines.",
    category: "Threat Intelligence",
    source: "Elastic / GitHub",
    url: "https://github.com/elastic/detection-rules",
    origin: "verified",
    tags: ["detections", "sigma", "hunting", "rules"],
  },
  {
    id: "ti-sigma",
    title: "SigmaHQ Rules",
    description:
      "Generic, vendor-neutral detection rule format with a large community rule base and tooling for translation.",
    category: "Threat Intelligence",
    source: "SigmaHQ / GitHub",
    url: "https://github.com/SigmaHQ/sigma",
    origin: "verified",
    tags: ["sigma", "detection", "siem", "rules"],
  },

  // ---------------------------------------------------------------- AI Security
  {
    id: "ai-owasp-top10-llm",
    title: "OWASP Top 10 for LLM Applications",
    description:
      "The main reference list of security risks for large language model applications, including prompt injection and insecure output handling.",
    category: "AI Security",
    source: "OWASP",
    url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
    origin: "verified",
    tags: ["llm", "prompt injection", "owasp", "risks"],
  },
  {
    id: "ai-portswigger-llm",
    title: "PortSwigger Web Security Academy — LLM Attacks",
    description:
      "Hands-on labs covering prompt injection, indirect prompt injection and LLM-specific exploitation techniques.",
    category: "AI Security",
    source: "PortSwigger",
    url: "https://portswigger.net/web-security/llm-attacks",
    origin: "verified",
    tags: ["labs", "injection", "hands-on"],
  },
  {
    id: "ai-owasp-cheatsheets",
    title: "OWASP Cheat Sheet Series",
    description:
      "Concise, practitioner-written security guidance covering LLM, API, authentication and many other topics.",
    category: "AI Security",
    source: "OWASP",
    url: "https://cheatsheetseries.owasp.org/",
    origin: "verified",
    tags: ["cheatsheets", "guidance", "reference"],
  },
  {
    id: "ai-cloudflare-gateway",
    title: "Cloudflare AI Gateway Documentation",
    description:
      "Practical reference for putting rate limiting, logging and caching controls in front of AI model traffic.",
    category: "AI Security",
    source: "Cloudflare",
    url: "https://docs.cloudflare.com/ai-gateway/",
    origin: "verified",
    tags: ["gateway", "rate limiting", "observability"],
  },
  {
    id: "ai-microsoft-azure-ai",
    title: "Microsoft Azure AI Services Documentation",
    description:
      "Official documentation for Azure AI services including security, identity and content filtering options.",
    category: "AI Security",
    source: "Microsoft",
    url: "https://learn.microsoft.com/en-us/azure/ai-services/",
    origin: "verified",
    tags: ["azure", "ai services", "docs"],
  },
  {
    id: "ai-nist-ai-rmf",
    title: "NIST AI Risk Management Framework",
    description:
      "Voluntary framework for managing AI risks: govern, map, measure and manage, with a companion playbook.",
    category: "AI Security",
    source: "NIST",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    origin: "verified",
    tags: ["governance", "risk", "framework", "policy"],
  },
  {
    id: "ai-huggingface-security",
    title: "Hugging Face Hub Security & Documentation",
    description:
      "Guidance for safely publishing, scanning and consuming open models and datasets from the model hub.",
    category: "AI Security",
    source: "Hugging Face",
    url: "https://huggingface.co/docs/hub/security",
    origin: "verified",
    tags: ["models", "datasets", "scanning", "supply chain"],
  },
  {
    id: "ai-google-security-research",
    title: "Google Security Research Blog & Datasets",
    description:
      "Deep research into memory safety, exploitation and ML security, with open tooling and vulnerability datasets.",
    category: "AI Security",
    source: "Google Project Zero",
    url: "https://google.github.io/security-research/",
    origin: "verified",
    tags: ["p0", "exploitation", "datasets", "research"],
  },

  // ---------------------------------------------------------------- Network Security
  {
    id: "net-pfsense-docs",
    title: "pfSense Documentation — Firewalling",
    description:
      "Detailed reference for pfSense rules, NAT, aliases and routing, a common hands-on platform for network security labs.",
    category: "Network Security",
    source: "pfSense / Netgate",
    url: "https://docs.netgate.com/pfsense/en/latest/firewall/index.html",
    origin: "verified",
    tags: ["firewall", "nat", "routing", "labs"],
  },
  {
    id: "net-server-side-request-forgery",
    title: "Server-Side Request Forgery — Web Security Academy",
    description:
      "Interactive labs covering SSRF exploitation, internal service access and allow-list bypass techniques.",
    category: "Network Security",
    source: "PortSwigger",
    url: "https://portswigger.net/web-security/ssrf",
    origin: "verified",
    tags: ["ssrf", "labs", "internal services", "exploitation"],
  },
  {
    id: "net-nmap-ref",
    title: "Nmap Reference Guide",
    description:
      "Authoritative documentation for the network scanner: scan techniques, timing, scripts and output formats.",
    category: "Network Security",
    source: "Nmap",
    url: "https://nmap.org/book/man.html",
    origin: "verified",
    tags: ["scanning", "recon", "cli", "reference"],
  },
  {
    id: "net-nuclei-templates",
    title: "ProjectDiscovery Nuclei Templates",
    description:
      "Community template collection for protocol-based vulnerability scanning, widely used for authorized assessments.",
    category: "Network Security",
    source: "GitHub",
    url: "https://github.com/projectdiscovery/nuclei-templates",
    origin: "verified",
    tags: ["templates", "scanning", "automation"],
  },
  {
    id: "net-rfc",
    title: "IETF RFC Editor",
    description:
      "Primary source for internet standards and protocol specifications, essential for understanding traffic on the wire.",
    category: "Network Security",
    source: "IETF",
    url: "https://www.rfc-editor.org/",
    origin: "verified",
    tags: ["rfc", "protocols", "standards", "pki"],
  },
  {
    id: "net-cisa-advisories",
    title: "CISA Cyber Threats and Advisories",
    description:
      "Official advisories, alerts and known-exploited vulnerability updates published by CISA for defenders.",
    category: "Network Security",
    source: "CISA",
    url: "https://www.cisa.gov/topics/cyber-threats-and-advisories",
    origin: "verified",
    tags: ["cisa", "advisories", "alerts", "kev"],
  },
  {
    id: "net-wireshark",
    title: "Wireshark Documentation",
    description:
      "Official user guide for the packet analyser, with protocol dissector references and display filter syntax.",
    category: "Network Security",
    source: "Wireshark",
    url: "https://www.wireshark.org/docs/wsug_html_chunked/",
    origin: "verified",
    tags: ["packets", "traffic", "pcap", "filters"],
  },
  {
    id: "net-tor-project",
    title: "The Tor Project — Overview and Technical Papers",
    description:
      "Background and protocol design material for onion routing, useful for anonymisation and censorship-resistance research.",
    category: "Network Security",
    source: "Tor Project",
    url: "https://support.torproject.org/about/",
    origin: "verified",
    tags: ["tor", "anonymity", "onion", "protocols"],
  },

  // ---------------------------------------------------------------- Cloud Security
  {
    id: "cloud-aws-security",
    title: "AWS Security Best Practices",
    description:
      "Central hub of AWS security guidance across identity, network isolation, data protection and logging.",
    category: "Cloud Security",
    source: "AWS",
    url: "https://aws.amazon.com/security/",
    origin: "verified",
    tags: ["aws", "iam", "best practices", "logging"],
  },
  {
    id: "cloud-aws-waf",
    title: "AWS WAF Documentation",
    description:
      "How to protect web applications with layer 7 filtering, rate-based rules and managed rule groups.",
    category: "Cloud Security",
    source: "AWS",
    url: "https://docs.aws.amazon.com/waf/latest/developerguide/",
    origin: "verified",
    tags: ["waf", "owasp", "ddos", "filtering"],
  },
  {
    id: "cloud-azure-security",
    title: "Microsoft Azure Security Documentation",
    description:
      "Reference for Entra ID, Defender for Cloud, network controls and security baselines across Azure.",
    category: "Cloud Security",
    source: "Microsoft",
    url: "https://learn.microsoft.com/en-us/azure/security/",
    origin: "verified",
    tags: ["azure", "entra id", "defender", "baseline"],
  },
  {
    id: "cloud-gcp-vpc-sc",
    title: "Google Cloud VPC Service Controls",
    description:
      "How to lock down data exfiltration paths with perimeters around Google Cloud resources.",
    category: "Cloud Security",
    source: "Google Cloud",
    url: "https://cloud.google.com/security/products/vpc-service-controls",
    origin: "verified",
    tags: ["gcp", "perimeter", "exfiltration", "data"],
  },
  {
    id: "cloud-gcp-assured",
    title: "Google Cloud Security Command Center",
    description:
      "Centralised security posture management, asset discovery and vulnerability findings across Google Cloud.",
    category: "Cloud Security",
    source: "Google Cloud",
    url: "https://cloud.google.com/security/products/security-command-center",
    origin: "verified",
    tags: ["scc", "posture", "assets", "findings"],
  },
  {
    id: "cloud-cloudflare-waf",
    title: "Cloudflare Web Application Firewall Docs",
    description:
      "Rules, bot management and edge security features, with concrete configuration examples.",
    category: "Cloud Security",
    source: "Cloudflare",
    url: "https://docs.cloudflare.com/waf/",
    origin: "verified",
    tags: ["waf", "edge", "bots", "rules"],
  },
  {
    id: "cloud-k8s-security",
    title: "Kubernetes Security Documentation",
    description:
      "Official hardening, RBAC, pod security and network policy guidance for container platforms.",
    category: "Cloud Security",
    source: "Kubernetes",
    url: "https://kubernetes.io/docs/concepts/security/",
    origin: "verified",
    tags: ["kubernetes", "rbac", "hardening", "containers"],
  },
  {
    id: "cloud-scorecard",
    title: "OpenSSF Scorecard",
    description:
      "Open source security scorecards that rate projects on practices like branch protection, signed releases and fuzzing.",
    category: "Cloud Security",
    source: "OpenSSF / GitHub",
    url: "https://github.com/ossf/scorecard",
    origin: "verified",
    tags: ["supply chain", "scorecard", "oss", "ossf"],
  },

  // ---------------------------------------------------------------- Security Operations (SOC)
  {
    id: "soc-sans-whitepapers",
    title: "SANS White Papers",
    description:
      "Deep technical papers on detection engineering, incident response, hunting and network defence.",
    category: "Security Operations (SOC)",
    source: "SANS",
    url: "https://www.sans.org/white-papers/",
    origin: "verified",
    tags: ["detection", "ir", "hunting", "papers"],
  },
  {
    id: "soc-elastic-security",
    title: "Elastic Security Overview",
    description:
      "Overview of the Elastic detection and response stack used to build SOC workflows and analytics.",
    category: "Security Operations (SOC)",
    source: "Elastic",
    url: "https://elastic.co/security",
    origin: "verified",
    tags: ["siem", "elastic", "analytics", "xdr"],
  },
  {
    id: "soc-microsoft-defender-xdr",
    title: "Microsoft Defender XDR Documentation",
    description:
      "Endpoint and cloud detection engineering documentation, including custom detection rules and KQL.",
    category: "Security Operations (SOC)",
    source: "Microsoft",
    url: "https://learn.microsoft.com/en-us/defender-xdr",
    origin: "verified",
    tags: ["xdr", "kql", "detection", "endpoint"],
  },
  {
    id: "soc-caldera",
    title: "MITRE Caldera — Adversary Emulation",
    description:
      "Automation framework for generating adversary emulation plans and running purple-team exercises.",
    category: "Security Operations (SOC)",
    source: "MITRE / GitHub",
    url: "https://github.com/mitre/caldera",
    origin: "verified",
    tags: ["caldera", "emulation", "purple team", "automation"],
  },
  {
    id: "soc-atomic-red-team",
    title: "Atomic Red Team",
    description:
      "A library of atomic tests that emulate individual attacker behaviours, ideal for validating detection coverage.",
    category: "Security Operations (SOC)",
    source: "Red Canary / GitHub",
    url: "https://github.com/redcanaryco/atomic-red-team",
    origin: "verified",
    tags: ["atomic", "emulation", "purple team", "testing"],
  },
  {
    id: "soc-ctid",
    title: "Center for Threat-Informed Defense",
    description:
      "Home of threat-informed defense research including adversary emulation libraries and attack emulation case studies.",
    category: "Security Operations (SOC)",
    source: "CTID",
    url: "https://github.com/center-for-threat-informed-defense/",
    origin: "verified",
    tags: ["threat-informed defense", "emulation", "research"],
  },
  {
    id: "soc-mitre-d3fend",
    title: "MITRE D3FEND",
    description:
      "Countermeasure knowledge base mapping defensive techniques to offensive ATT&CK techniques.",
    category: "Security Operations (SOC)",
    source: "MITRE",
    url: "https://d3fend.mitre.org/",
    origin: "verified",
    tags: ["d3fend", "countermeasures", "defensive", "mapping"],
  },
  {
    id: "soc-isc-sans",
    title: "SANS Internet Storm Center",
    description:
      "Daily incident handling notes, honeypot telemetry and practical guidance on emerging attack activity.",
    category: "Security Operations (SOC)",
    source: "SANS ISC",
    url: "https://isc.sans.edu/",
    origin: "verified",
    tags: ["incident handling", "daily", "telemetry"],
  },

  // ---------------------------------------------------------------- Vulnerability Management
  {
    id: "vm-nvd",
    title: "NIST National Vulnerability Database",
    description:
      "Authoritative CVE repository with CPE matching, severity scoring and references for known vulnerabilities.",
    category: "Vulnerability Management",
    source: "NIST",
    url: "https://nvd.nist.gov/",
    origin: "verified",
    tags: ["cve", "cpe", "severity", "reference"],
  },
  {
    id: "vm-cve",
    title: "CVE Program — CVE Record Lookup",
    description:
      "The canonical CVE record repository operated by MITRE, with the official JSON record API.",
    category: "Vulnerability Management",
    source: "MITRE",
    url: "https://cve.mitre.org/",
    origin: "verified",
    tags: ["cve", "records", "json", "reference"],
  },
  {
    id: "vm-first-cvss",
    title: "FIRST — Common Vulnerability Scoring System",
    description:
      "The CVSS v4.0 specification, calculator and user guide, including the vulnerability metrics rationale.",
    category: "Vulnerability Management",
    source: "FIRST",
    url: "https://www.first.org/cvss/",
    origin: "verified",
    tags: ["cvss", "scoring", "severity", "calculator"],
  },
  {
    id: "vm-osv",
    title: "Open Source Vulnerabilities Database",
    description:
      "Machine-readable vulnerability database for open source packages, grouped by ecosystem and package version.",
    category: "Vulnerability Management",
    source: "OSV",
    url: "https://osv.dev/",
    origin: "verified",
    tags: ["osv", "packages", "api", "dependencies"],
  },
  {
    id: "vm-epss",
    title: "EPSS — Exploit Prediction Scoring System",
    description:
      "Daily probability estimates that a CVE will be exploited in the next 30 days, with a documented API.",
    category: "Vulnerability Management",
    source: "FIRST",
    url: "https://www.first.org/epss/",
    origin: "verified",
    tags: ["epss", "exploitation", "prioritisation", "api"],
  },
  {
    id: "soc-nist-800-61",
    title: "NIST SP 800-61 Rev. 2 — Incident Handling Guide",
    description:
      "The reference incident handling lifecycle covering preparation, detection, analysis, containment and recovery.",
    category: "Security Operations (SOC)",
    source: "NIST",
    url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
    origin: "verified",
    tags: ["incident handling", "lifecycle", "sp800-61"],
  },
  {
    id: "vm-owasp-asvs",
    title: "OWASP Application Security Verification Standard",
    description:
      "Verifiable security requirements for web applications, usable as a testing and audit checklist.",
    category: "Vulnerability Management",
    source: "OWASP",
    url: "https://owasp.org/www-project-application-security-verification-standard/",
    origin: "verified",
    tags: ["asvs", "requirements", "audit", "checklist"],
  },
  {
    id: "vm-owasp-top10",
    title: "OWASP Top 10 — The Ten Most Critical Web Application Risks",
    description:
      "The most widely recognised awareness document on the biggest risks to web applications.",
    category: "Vulnerability Management",
    source: "OWASP",
    url: "https://owasp.org/www-project-top-ten/",
    origin: "verified",
    tags: ["top 10", "web", "awareness", "risk"],
  },
  {
    id: "soc-sigma-format",
    title: "Sigma Rule Format Specification",
    description:
      "Generic signature format for SIEM systems, with a formal specification and rule converter tooling.",
    category: "Security Operations (SOC)",
    source: "SigmaHQ / GitHub",
    url: "https://github.com/SigmaHQ/sigma-specification",
    origin: "verified",
    tags: ["sigma", "specification", "signatures", "siem"],
  },
  {
    id: "vm-virustotal",
    title: "VirusTotal — File and URL Analysis",
    description:
      "Multi-engine scanning and sandboxing service for triaging suspicious files and URLs during research.",
    category: "Vulnerability Management",
    source: "VirusTotal",
    url: "https://www.virustotal.com/",
    origin: "sample",
    tags: ["sandbox", "malware", "triage", "analysis"],
  },
  {
    id: "vm-tria-ge",
    title: "Triage — Sandbox Analysis Service",
    description:
      "Sandboxed malware detonation environment that reports extracted strings, behaviour and network indicators.",
    category: "Vulnerability Management",
    source: "Triage",
    url: "https://tria.ge/",
    origin: "sample",
    tags: ["sandbox", "detonation", "indicators"],
  },
  {
    id: "vm-tensable",
    title: "Tenable Vulnerability Management",
    description:
      "Vendor overview of continuous vulnerability management and exposure prioritisation practices.",
    category: "Vulnerability Management",
    source: "Tenable",
    url: "https://www.tenable.com/",
    origin: "sample",
    tags: ["exposure", "scanning", "prioritisation"],
  },
  {
    id: "vm-intezer",
    title: "Intezer — Software Supply Chain Security",
    description:
      "Research-driven analysis of code lineage and open source supply chain risk, with practical write-ups.",
    category: "Vulnerability Management",
    source: "Intezer",
    url: "https://www.intezer.com/",
    origin: "sample",
    tags: ["supply chain", "code lineage", "sbom"],
  },
  {
    id: "vm-horizon-security",
    title: "Horizon Security — Offensive Security Research",
    description:
      "Independent research blog covering exploit development, vulnerability discovery and tooling write-ups.",
    category: "Vulnerability Management",
    source: "Horizon Security",
    url: "https://www.horizonsecurity.com/",
    origin: "sample",
    tags: ["exploits", "research", "discovery"],
  },
  {
    id: "vm-theharvester",
    title: "theHarvester — OSINT Recon Tool",
    description:
      "Open source tool for gathering emails, hosts and subdomains from public sources to seed vulnerability research.",
    category: "Vulnerability Management",
    source: "GitHub",
    url: "https://github.com/laramies/theharvester",
    origin: "sample",
    tags: ["osint", "recon", "tooling", "subdomains"],
  },
  {
    id: "vm-overthewire",
    title: "OverTheWire: War Games",
    description:
      "Beginner-friendly security challenges that build practical command line and Linux administration skills.",
    category: "Vulnerability Management",
    source: "OverTheWire",
    url: "https://overthewire.org/wargames/",
    origin: "sample",
    tags: ["labs", "beginner", "linux", "practice"],
  },
  {
    id: "vm-picoctf",
    title: "picoCTF — Free Security Challenges",
    description:
      "Free, gamified capture-the-flag challenges for students covering forensics, crypto and web exploitation.",
    category: "Vulnerability Management",
    source: "picoCTF",
    url: "https://picoctf.org/",
    origin: "sample",
    tags: ["ctf", "practice", "students", "free"],
  },
];

export function getResourceById(id: string): Resource | undefined {
  return RESOURCES.find((r) => r.id === id);
}
