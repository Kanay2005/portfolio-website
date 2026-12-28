import type { ReactNode } from "react";

import FolderNav from "../components/folder-nav";

export default function FoldersLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <FolderNav />
      {children}
    </div>
  );
}
