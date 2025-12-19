export const getSiteInfoQuery = `
  query GetSiteInfo {
    generalSettings {
      title
      description
    }
    seo {
      schema {
        siteUrl
        siteName
      }
      openGraph {
        frontPage {
          title
        }
      }
    }
  }
`;

export const getAllPostsQuery = `
  query GetAllPosts {
    posts(first: 10, where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        id
        slug
        title
        date
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export const getPostBySlugQuery = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      title
      content
      date
      slug
      author {
        node {
          name
        }
      }
      featuredImage {
        node {
          sourceUrl
        }
      }
      seo {
        title
        metaDesc
      }
    }
  }
`;

// FIXED: Exact names based on your ACF settings
export const getPageBySlugQuery = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      title
      slug
      seo {
        title
        metaDesc
        opengraphImage {
          sourceUrl
        }
      }
      homepageComponents {
        
        # 1. HERO SECTION
        heroSection {
          title
          description
          button1Text      # from button_1_text
          button1Link      # from button_1_link
          button2Text      # from button_2_text
          button2Link      # from button_2_link
          
          # FIXED: You named it 'hero_image', so GraphQL calls it 'heroImage'
          heroImage {     
            node {
              sourceUrl
              altText
            }
          }
        }

        # 2. FAQ SECTION
        faqSection {
          sectionTitle
          faq1Question     # from faq_1_question
          faq1Answer       # from faq_1_answer
          faq2Question
          faq2Answer
          faq3Question
          faq3Answer
        }

        # 3. REVIEW SECTION
        #reviewSection {
        #  sectionTitle
        #  
        #  # FIXED: Standard camelCase conversions
        #  review1Author    # from review_1_author
        #  review1Text      # from review_1_text
        #  review1Rating    # from review_1_rating
        #  
        #  review2Author    # from review_2_author
        #  review2Text
        #  review2Rating
        #  
        #  review3Author    # from review_3_author
        #  review3Text
        #  review3Rating
        #}
      }
    }
  }
`;