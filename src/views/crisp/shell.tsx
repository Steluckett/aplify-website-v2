import type { ReactNode } from "react";


import { AskPanel } from "./ask";
import { CrispBookDemo } from "./book-demo";
import { CrispFooter } from "./footer";
import { HashScroll } from "./hash-scroll";
import { CrispNav } from "./nav";

/**
 * The frame every CRISP page shares: the scoped `.crisp` root, the sticky
 * header, the book-a-demo overlay, one `<main>`, and the footer. `current`
 * is the page's own path, so the header can mark its link.
 */
export const CrispShell = ({
  children,
  current,
}: {
  children: ReactNode;
  current?: string;
}) => (
  <div className="crisp">
    <CrispNav current={current} />
    <CrispBookDemo />
    <AskPanel />
    <HashScroll />
    <main className="w-full overflow-x-clip">{children}</main>
    <CrispFooter />
  </div>
);
