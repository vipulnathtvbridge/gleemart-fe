'use client';
import { Block } from 'models/block';
import { CategoryItem } from 'models/category';
import { TextOption } from 'models/option';
import React from 'react';

import { useTranslations } from 'hooks/useTranslations';

export interface CategorySelectorItem {
  categoryPointer?: string;
  showAllChildCategories?: boolean;
}

export interface GLCategoryListingBlockProps extends Block {
  fields: {
    title?: string;
    categorySelector?: CategorySelectorItem[];
    backgroundColor?: TextOption;
    fullWidthBlock?: boolean;
  };
  categories?: CategoryItem[];
  onCategoryClick?: (category: CategoryItem) => void;
}

export const GLCategoryListingBlock: React.FC<GLCategoryListingBlockProps> = ({
  fields,
  categories: categoriesProp,
  onCategoryClick,
}) => {
  const translate = useTranslations();

  const categories = React.useMemo(() => {
    if (categoriesProp?.length) return categoriesProp;
    if (fields.categorySelector) {
      return fields.categorySelector
        .flatMap((selector: any) => {
          if (Array.isArray(selector?.categoryPointer)) {
            return selector.categoryPointer
              .map((p: any) => p?.item)
              .filter(Boolean);
          }
          return selector?.categoryPointer?.item
            ? [selector.categoryPointer.item]
            : [];
        })
        .filter(Boolean);
    }
    return [];
  }, [categoriesProp, fields.categorySelector]);

  const bgColorValue = Array.isArray(fields.backgroundColor)
    ? fields.backgroundColor?.[0]?.value
    : fields.backgroundColor?.value;

  const containerStyle: React.CSSProperties =
    bgColorValue && !bgColorValue.startsWith('bg-')
      ? { backgroundColor: bgColorValue }
      : {};

  const containerClasses = React.useMemo(() => {
    const isFullWidth = fields.fullWidthBlock;
    const bgClass =
      bgColorValue && bgColorValue.startsWith('bg-') ? bgColorValue : '';
    return isFullWidth
      ? `w-full ${bgClass}`
      : `w-full max-w-7xl mx-auto ${bgClass}`;
  }, [fields.fullWidthBlock, bgColorValue]);

  const handleCategoryClick = (category: CategoryItem) =>
    onCategoryClick?.(category);

  if (!categories.length) {
    return (
      <div className={containerClasses}>
        <div className="mx-auto max-w-7xl px-4 py-12">
          {fields.title && (
            <h2 className="mb-4 text-2xl font-semibold text-black">
              {fields.title}
            </h2>
          )}
          <div className="py-12 text-center text-gray-500">
            {translate('categorylisting.nocategories')}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses} style={containerStyle}>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 py-12">
        {fields.title && (
          <h2 className="text-2xl font-semibold text-black">{fields.title}</h2>
        )}

        <div className="relative w-full">
          <div
            className="scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-gray-300 no-scroll-arrows flex snap-x gap-4 overflow-x-auto overflow-y-auto whitespace-nowrap pb-4"
            style={{ scrollbarGutter: 'stable', minHeight: '180px' }} // ensures scrollbar appears in Firefox
          >
            {categories.map((category) => {
              const categoryImage = category.images?.[0]?.url;
              const categoryUrl = category.url || '#';

              return (
                <a
                  key={category.id}
                  href={categoryUrl}
                  onClick={(e) => {
                    if (onCategoryClick) {
                      e.preventDefault();
                      handleCategoryClick(category);
                    }
                  }}
                  className="flex-shrink-0 cursor-pointer snap-start overflow-hidden rounded-md bg-white transition-shadow duration-300 hover:shadow-lg"
                  aria-label={`View ${category.name} category`}
                >
                  <div
                    className="relative overflow-hidden bg-gray-800"
                    style={{ width: '221px', height: '163px' }}
                  >
                    {categoryImage ? (
                      <img
                        src={categoryImage}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center" />
                    )}
                  </div>

                  <div className="flex items-center gap-2 px-2 py-2">
                    <span className="text-base font-semibold text-primary">
                      {category.name}
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="shrink-0"
                    >
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Right gradient overlay */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>

      {/* Scrollbar global CSS */}
      <style jsx global>{`
        /* Hide scrollbar buttons in WebKit browsers */
        .no-scroll-arrows::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }

        /* Thin scrollbar */
        .no-scroll-arrows::-webkit-scrollbar {
          height: 8px;
          width: 8px;
        }

        /* Thumb color */
        .no-scroll-arrows::-webkit-scrollbar-thumb {
          background-color: #4b5563; /* gray-700 */
          border-radius: 4px;
        }

        /* Track color */
        .no-scroll-arrows::-webkit-scrollbar-track {
          background: #d1d5db; /* gray-300 */
        }
      `}</style>
    </div>
  );
};
