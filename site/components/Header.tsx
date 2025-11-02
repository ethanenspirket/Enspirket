import { loadConfig } from "@/lib/config";
import HeaderClient from "@/components/HeaderClient";

export default function Header() {
  const cfg = loadConfig();
  return <HeaderClient name={cfg.name} logo={cfg.logo} />;
}


