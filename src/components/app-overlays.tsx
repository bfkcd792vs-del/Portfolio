"use client";

import RemoteCursors from "@/components/realtime/remote-cursors";
import EasterEggs from "@/components/easter-eggs";
import ElasticCursor from "@/components/ui/ElasticCursor";
import AvailabilityBadge from "@/components/availability-badge";

export default function AppOverlays() {
  return (
    <>
      <RemoteCursors />
      <EasterEggs />
      <ElasticCursor />
      <AvailabilityBadge />
    </>
  );
}
