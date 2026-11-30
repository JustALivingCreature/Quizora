import React from "react";
import {
  Atom,
  BookOpen,
  Code2,
  Compass,
  Cpu,
  Database,
  Dna,
  FlaskConical,
  Globe,
  Sigma,
  Terminal,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Globe,
  Compass,
  Cpu,
  Sigma,
  Atom,
  FlaskConical,
  Dna,
  Terminal,
  Code2,
  Database,
};

interface SubjectIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ name, className = "w-5 h-5", style }) => {
  const Icon = ICON_MAP[name] ?? BookOpen;
  return <Icon className={className} style={style} />;
};
