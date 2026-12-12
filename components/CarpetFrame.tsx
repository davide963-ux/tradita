import type { ReactNode } from "react";

/**
 * The whole site is a hand-woven rug lying on a wooden floor:
 *   .rug        -> outer border band (repeating kilim tile) + fringes (::before/::after)
 *   .rug-guard  -> narrow inner guard stripe (small diamond tile)
 *   .rug-field  -> the cream "field" where content lives
 * Pure CSS backgrounds with `background-repeat: round`, so tiles are never cut at the edges.
 */
export function CarpetFrame({ children }: { children: ReactNode }) {
  return (
    <div className="floor">
      <div className="rug">
        <div className="rug-guard">
          <div className="rug-field">{children}</div>
        </div>
      </div>
    </div>
  );
}
