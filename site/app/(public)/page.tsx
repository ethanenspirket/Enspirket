import { loadConfig } from "@/lib/config";
import type { Metadata } from "next";
import { loadMenu } from "@/lib/menu";
import InteractiveHomePage from "@/components/InteractiveHomePage";
import CustomizationChecklist from "@/components/CustomizationChecklist";

export const revalidate = false;

export default async function HomePage() {
  const config = loadConfig();
  const items = await loadMenu();
  const previewItems = items.filter((i) => config.menuPreviewIds.includes(i.id));

  return (
    <div>
      <InteractiveHomePage config={config} menuItems={items} previewItems={previewItems} />
      <CustomizationChecklist />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Home",
};


