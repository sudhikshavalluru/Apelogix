import {
  ShieldCheck,
  FileCheck2,
  Cpu,
  Lock,
  UserCheck,
  Layers,
} from 'lucide-react';

export function ServiceIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'grc':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'iso':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'ethical-ai':
      return <Cpu className={className} aria-hidden="true" />;
    case 'data-protection':
      return <Lock className={className} aria-hidden="true" />;
    case 'vciso':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'it-strategy':
      return <Layers className={className} aria-hidden="true" />;
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
