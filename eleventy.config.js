import EleventyVitePlugin from '@11ty/eleventy-plugin-vite';

// Eleventy writes the HTML. Vite then bundles the CSS and JavaScript that HTML
// asks for, which is what makes `@import "@campo-design/css"` work: a browser
// can't load an npm package by its name.
export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyVitePlugin);

  // Vite reads Eleventy's output folder, so the source assets have to be there.
  eleventyConfig.addPassthroughCopy('src/assets');
  eleventyConfig.setServerPassthroughCopyBehavior('copy');
}

export const config = {
  dir: { input: 'src', output: 'dist' },
  htmlTemplateEngine: 'njk',
  markdownTemplateEngine: 'njk',
};
