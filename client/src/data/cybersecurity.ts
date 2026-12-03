import {
  Building2,
  Clock,
  ShieldCheck,
  Code2,
  Compass,
  FileLock2,
  Fingerprint,
  Headset,
  Landmark,
  Layers,
  Network,
  RadioTower,
  Radar,
  ScanSearch,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";

// KANOHA TECHNOLOGY LIMITED — subsidiary of KANOHA LIMITED (BR 81598636, incorporated 12 Nov 2026).
export const CYBER_COMPANY = {
  name: "KANOHA TECHNOLOGY LIMITED",
  brn: "81598636",
  phone: "+852 96628006",
  phoneHref: "tel:+85296628006",
  email: "kanohalimited@gmail.com",
  address: "RM 1307, 13/F., KENBO COMMERCIAL BUILDING, 335-339 QUEEN'S ROAD WEST, HONG KONG",
};

export type CyberItem = { title: string; desc: string; icon: LucideIcon };

export const CYBER_HIGHLIGHTS: CyberItem[] = [
  { title: "Threat intelligence", desc: "Detect · Analyze · Respond", icon: Radar },
  { title: "Resilient by design", desc: "Security built into your journey", icon: ShieldCheck },
  { title: "24 / 7 mindset", desc: "Always evolving protection", icon: Clock },
];

export const CYBER_PORTFOLIO: CyberItem[] = [
  {
    title: "Network & Cloud Security",
    desc: "Secure network boundaries, cloud workloads, web applications and hybrid environments with modern protection.",
    icon: Network,
  },
  {
    title: "Application Security",
    desc: "Embed security throughout the software lifecycle with SAST, DAST, SCA, API security and ASPM.",
    icon: Code2,
  },
  {
    title: "Threat Detection & Response",
    desc: "Improve visibility and response with threat analytics, NDR, XDR, SIEM and intelligent automation.",
    icon: Radar,
  },
  {
    title: "Identity & Access Security",
    desc: "Control privileged access, manage identity risks and protect critical accounts across your enterprise.",
    icon: Fingerprint,
  },
  {
    title: "Data Security & DLP",
    desc: "Protect sensitive data through discovery, classification, policy enforcement and data loss prevention.",
    icon: FileLock2,
  },
  {
    title: "Risk & Vulnerability Management",
    desc: "Identify, prioritize and remediate vulnerabilities and exposures across your attack surface.",
    icon: ScanSearch,
  },
];

export const CYBER_SERVICES: CyberItem[] = [
  {
    title: "Technology Distribution",
    desc: "Access a curated portfolio of globally trusted cybersecurity solutions, licensing expertise and partner enablement.",
    icon: Layers,
  },
  {
    title: "Consulting & Architecture",
    desc: "Security assessments, solution architecture, technology roadmaps and practical design recommendations.",
    icon: Compass,
  },
  {
    title: "Integration & Deployment",
    desc: "Professional implementation, configuration, integration, migration and optimization services.",
    icon: Workflow,
  },
  {
    title: "Managed Security Services",
    desc: "Operational support, monitoring, incident readiness, managed detection and continuous improvement.",
    icon: Headset,
  },
];

export const CYBER_STATS = [
  { value: "End-to-end", label: "Security lifecycle coverage" },
  { value: "Multi-vendor", label: "Independent technology approach" },
  { value: "Local expertise", label: "Regional delivery capability" },
  { value: "Outcome-led", label: "Business-focused solutions" },
];

export const CYBER_INDUSTRIES: CyberItem[] = [
  { title: "Banking & Finance", desc: "Protect critical services, sensitive data and customer trust.", icon: Landmark },
  { title: "Government", desc: "Build resilient and secure digital public infrastructure.", icon: Building2 },
  { title: "Enterprise", desc: "Scale protection across complex hybrid environments.", icon: Server },
  { title: "Telecom & Technology", desc: "Secure connectivity, platforms, applications and innovation.", icon: RadioTower },
];

export const CYBER_ECOSYSTEM = [
  "CHECK POINT",
  "FORTRA",
  "CHECKMARX",
  "CISCO",
  "DARKTRACE",
  "PALO ALTO NETWORKS",
  "FORTINET",
  "CROWDSTRIKE",
  "SPLUNK",
  "TREND MICRO",
  "QUALYS",
  "TENABLE",
];
