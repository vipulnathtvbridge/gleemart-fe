'use client';

import { Block } from 'models/block';
import { LinkFieldDefinition } from 'models/navigation';
import { TextOption } from 'models/option';
import React, { useEffect, useState } from 'react';

import { useTranslations } from 'hooks/useTranslations';

export interface Testimonial {
  testimonialReview: string;
  testimonialName: string;
  testimonialRole: string;
}

export interface GLTestimonialsBlockProps extends Block {
  fields: {
    backgroundColor?: TextOption;
    isFullWidth?: boolean;
    title?: string;
    titleFontColor?: TextOption;
    _description?: string;
    descriptionFontColor?: TextOption;
    buttonColor?: TextOption;
    buttonTextColor?: TextOption;
    navigationLink?: LinkFieldDefinition;
    testimonialBackgroundColor?: TextOption;
    testimonials?: Testimonial[];
    showLeftSection?: boolean;
    showRightSection?: boolean;
  };
}

export const GLTestimonialsBlock: React.FC<GLTestimonialsBlockProps> = ({ fields }) => {
  const translate = useTranslations();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sanitizedDescription, setSanitizedDescription] = useState('');

  // Sanitize description HTML
  useEffect(() => {
    if (!fields?._description) return setSanitizedDescription('');
    import('isomorphic-dompurify').then((DOMPurifyModule) => {
      const DOMPurify = DOMPurifyModule.default;
      setSanitizedDescription(
        DOMPurify.sanitize(fields._description || '', {
          ALLOWED_TAGS: [
            'p',
            'br',
            'strong',
            'em',
            'a',
            'ul',
            'ol',
            'li',
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
          ],
          ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'style'],
        })
      );
    });
  }, [fields?._description]);

  const testimonials = fields?.testimonials || [];
  const showLeft = fields?.showLeftSection ?? false;
  const showRight = fields?.showRightSection ?? false;

  const containerClasses = fields?.isFullWidth
    ? 'block w-full'
    : 'block w-full max-w-7xl mx-auto';

  return (
    <div
      className={containerClasses}
      style={{ backgroundColor: fields?.backgroundColor?.value }}
    >
      <div className="p-8 md:p-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* LEFT SECTION */}
          {showLeft && (
            <div className="flex w-full flex-col justify-center gap-5">
              {fields?.title && (
                <h2
                  className="text-3xl font-semibold"
                  style={{ color: fields?.titleFontColor?.value }}
                >
                  {fields.title}
                </h2>
              )}

              {sanitizedDescription && (
                <div
                  className="text-base leading-relaxed"
                  style={{ color: fields?.descriptionFontColor?.value }}
                  dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
                />
              )}

              {fields?.navigationLink?.text && fields?.navigationLink?.url && (
                <div className="w-full pt-4">
                  <a
                    href={fields.navigationLink.url}
                    className="inline-flex items-center px-6 py-3 text-sm font-bold rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: fields?.buttonColor?.value || '#1e40af',
                      color: fields?.buttonTextColor?.value || '#ffffff',
                    }}
                  >
                    {fields.navigationLink.text}
                  </a>
                </div>
              )}
            </div>
          )}

          {/* RIGHT SECTION */}
          {showRight && testimonials.length > 0 && (
            <div
              className="flex w-full justify-center overflow-hidden bg-[#F8F6F2]"
              style={{
                backgroundColor: fields?.testimonialBackgroundColor?.value,
              }}
            >
              <div className="md:p-14px-[70px] flex w-full max-w-4xl items-start gap-6 p-10 py-[50px]">
                {currentIndex > 0 && (
                  <button
                    onClick={() => setCurrentIndex(currentIndex - 1)}
                    className="flex h-8 w-8 items-center justify-center self-center"
                    aria-label={translate('testimonials.previous')}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 25 25"
                      className="h-6 w-6 fill-current text-gray-900 hover:text-white"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M24 12.001H2.914l5.294-5.295-.707-.707L1 12.501l6.5 6.5.707-.707-5.293-5.293H24v-1z" />
                    </svg>
                  </button>
                )}

                {/* Testimonial content */}
                <div className="flex-1">
                  <p className="m-0 mb-6 text-sm font-semibold leading-relaxed">
                    "{testimonials[currentIndex].testimonialReview}"
                  </p>

                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold leading-tight">
                      {testimonials[currentIndex].testimonialName}
                    </span>
                    <span className="text-sm font-semibold leading-tight opacity-50">
                      {testimonials[currentIndex].testimonialRole}
                    </span>
                  </div>
                </div>

                {/* Right arrow button */}
                {currentIndex < testimonials.length - 1 && (
                  <button
                    onClick={() => setCurrentIndex(currentIndex + 1)}
                    className="flex h-8 w-8 items-center justify-center self-center"
                    aria-label={translate('testimonials.next')}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 25 25"
                      className="h-6 w-6 fill-current text-gray-900 hover:text-white"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
