import React from 'react';
export {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Instagram,
  Mail,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';

export const BehanceIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <text x="2" y="17" fontSize="13" fontWeight="800" fontFamily="sans-serif">
      Bē
    </text>
  </svg>
);
