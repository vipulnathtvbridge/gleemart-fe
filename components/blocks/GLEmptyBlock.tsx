'use client';

import React from 'react';

import { Block } from 'models/block';
import { TextOption } from 'models/option';

export type GLEmptyBlockSize = 'small' | 'medium' | 'large';

export interface GLEmptyBlockProps extends Block {
  fields: {
    emptyBlockSize?: TextOption[];
    backgroundColor?: TextOption[];
  };
}

const sizeMap: Record<GLEmptyBlockSize, string> = {
  small: 'h-4',
  medium: 'h-12',
  large: 'h-24',
};

export const GLEmptyBlock: React.FC<GLEmptyBlockProps> = ({ fields }) => {
  // Get the first item from arrays (Litium returns arrays)
  const sizeOption = fields?.emptyBlockSize?.[0];
  const bgOption = fields?.backgroundColor?.[0];

  // Build container styles - backgroundColor value is a Tailwind class like "bg-black"
  // We need to extract the actual color or use the value as a class
  const bgValue = bgOption?.value;
  const containerStyle: React.CSSProperties = {};

  // If bgValue starts with "bg-", it's a Tailwind class, otherwise it's a color value
  if (bgValue && !bgValue.startsWith('bg-')) {
    containerStyle.backgroundColor = bgValue;
  }

  // Get size value with fallback to medium
  const rawSizeValue = sizeOption?.value || 'medium';
  const sizeValue = rawSizeValue.toLowerCase() as GLEmptyBlockSize;

  // Build final className with background if it's a Tailwind class
  const finalClassName = `block w-full ${sizeMap[sizeValue]} ${bgValue?.startsWith('bg-') ? bgValue : ''}`.trim();

  return (
    <div
      className={finalClassName}
      style={containerStyle}
      aria-label="Empty Block"
    />
  );
};
