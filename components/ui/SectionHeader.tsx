import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-8 border-b border-rav-gold/30 pb-4">
      <h2 className="text-3xl font-bold text-rav-gold tracking-tight uppercase">{title}</h2>
      {subtitle && <p className="text-rav-muted mt-1">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;