import { AssetCrop } from "@/components/mission/AssetCrop";

export type TownSceneKind = "street" | "busStop" | "bus" | "busInside" | "bell" | "store";

const scenePosition: Record<TownSceneKind, string> = {
  busStop: "16% 25%",
  bus: "50% 25%",
  store: "84% 25%",
  street: "16% 77%",
  busInside: "50% 77%",
  bell: "84% 77%"
};

export function TownScene({
  kind,
  alt,
  className = "",
  priority = false
}: {
  kind: TownSceneKind;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <AssetCrop
      src="/mission/town-assets.png"
      alt={alt}
      position={scenePosition[kind]}
      priority={priority}
      className={`rounded-[30px] ${className}`}
    />
  );
}
