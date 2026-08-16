import Image from "next/image";
import clsx from "clsx";
import type { ImageSlot, Motif } from "@/content/art";
import { CoverArt } from "@/components/ui/CoverArt";

/**
 * An image slot. Renders the real file through `next/image` when `slot.src` is
 * set, and generated `CoverArt` when it is not — so a missing photo is a
 * designed surface rather than a hole.
 */
export function Media({
  slot,
  motif,
  className,
  sizes = "(min-width: 1024px) 460px, 100vw",
  priority = false,
  variant = "card",
}: {
  slot: ImageSlot;
  motif: Motif;
  className?: string;
  sizes?: string;
  priority?: boolean;
  variant?: "card" | "wide";
}) {
  return (
    <div className={clsx("relative overflow-hidden bg-p-soft", className)}>
      {slot.src ? (
        <Image
          src={slot.src}
          alt={slot.alt}
          width={slot.width}
          height={slot.height}
          sizes={sizes}
          priority={priority}
          className="h-full w-full object-cover"
        />
      ) : (
        <CoverArt motif={motif} variant={variant} className="h-full w-full" />
      )}
    </div>
  );
}
