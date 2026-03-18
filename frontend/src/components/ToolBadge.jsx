import React from 'react';
import * as Icons from 'lucide-react';

const toolIcons = {
  Photoshop: 'Palette',
  Illustrator: 'PenTool',
  Figma: 'PenSquare',
  Canva: 'Brush',
  Affinity: 'Droplet',
  Procreate: 'Paintbrush2',
  AfterEffects: 'Film',
  Premiere: 'Clapperboard',
  Lightroom: 'Sunset',
  InDesign: 'BookOpen',
  XD: 'Layout',
  Sketch: 'Square',
};

function ToolBadge({ toolName }) {
  const iconName = toolIcons[toolName] || 'Brush';
  const LucideIcon = Icons?.[iconName] || Icons.Brush;

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[48px] bg-[#EA7FAF]/20 text-[#EA7FAF] font-['Nunito'] text-sm font-semibold shadow-[6px_6px_0_0_#F9D7E6,12px_12px_0_0_#F3C0D9,18px_18px_0_0_#EDA9CC] hover:scale-105 active:scale-95 transition-all duration-300 ease-out">
      <LucideIcon className="w-4 h-4" />
      <span>{toolName}</span>
    </div>
  );
}

export default ToolBadge;