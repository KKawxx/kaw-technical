
import {
  tagRegistrySchema,
  type Tag,
} from "@/lib/schemas/tag.schema";

const tags: Tag[] = [
  // Domain
  { id: "networking", label: "Networking", category: "domain" },
  { id: "network-security", label: "Network Security", category: "domain" },
  { id: "infrastructure", label: "Infrastructure", category: "domain" },

  // Vendor
  { id: "cisco", label: "Cisco", category: "vendor" },
  { id: "fortinet", label: "Fortinet", category: "vendor" },
  { id: "palo-alto-networks", label: "Palo Alto Networks", category: "vendor" },
  { id: "sangfor", label: "Sangfor", category: "vendor" },
  { id: "watchguard", label: "WatchGuard", category: "vendor" },

  // Technology
  { id: "firewall", label: "Firewall", category: "technology" },
  { id: "vlan", label: "VLAN", category: "technology" },
  { id: "routing", label: "Routing", category: "technology" },
  { id: "switching", label: "Switching", category: "technology" },

  // Platform
  { id: "linux", label: "Linux", category: "platform" },
  { id: "virtualization", label: "Virtualization", category: "platform" },
];

export const tagRegistry = tagRegistrySchema.parse(tags);

export type { Tag, TagCategory } from "@/lib/schemas/tag.schema";
