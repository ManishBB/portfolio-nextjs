import { Briefcase, FileText, FolderGit2, Layers, PenLine } from "lucide-react";

const map = { briefcase: Briefcase, folder: FolderGit2, layers: Layers, pen: PenLine, file: FileText };

export function NavIcon({ name, className }: { name: keyof typeof map; className?: string }) {
  const Icon = map[name];
  return <Icon aria-hidden strokeWidth={1.75} className={className} />;
}
