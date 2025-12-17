import { gql } from '@apollo/client';

export const GL_TESTIMONIALS_BLOCK_FRAGMENT = gql`
  fragment GLTestimonialsBlock on GLTestimonialsBlock {
    fields {
      backgroundColor {
        name
        value
      }
      isFullWidth
      showLeftSection
      showRightSection
      title
      titleFontColor {
        name
        value
      }
      _description
      descriptionFontColor {
        name
        value
      }
      buttonColor {
        name
        value
      }
      buttonTextColor {
        name
        value
      }
      navigationLink {
        text
        url
      }
      testimonialBackgroundColor {
        name
        value
      }
      testimonials {
        testimonialReview
        testimonialName
        testimonialRole
      }
    }
  }
`;
