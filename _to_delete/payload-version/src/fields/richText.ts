import {
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

/**
 * A Word-like editor: a toolbar fixed at the top, headings, bold/italic/underline,
 * lists, links, quotes, images, tables and dividers.
 */
export const articleEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((f) => f.key !== 'heading'),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    FixedToolbarFeature(),
    HorizontalRuleFeature(),
    EXPERIMENTAL_TableFeature(),
  ],
})

/** A lighter editor for short descriptions and bios. */
export const simpleEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((f) => !['heading', 'upload', 'relationship'].includes(f.key)),
    FixedToolbarFeature(),
  ],
})
