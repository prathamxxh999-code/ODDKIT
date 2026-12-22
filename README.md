# ODDKIT

Design resource marketplace for React teams. Browse UI components, motion studies, 3D models, illustrations, icons and design resources.

## Development

Serve this folder with a static HTTP server such as `npx serve .`. Open the printed localhost address. No build step or environment variables are required.

## Deployment

Import the repository into Vercel with the Other framework preset and serve the repository root. Routes use URL fragments.

## Scope

Favorites, style guides, submissions use browser storage. Authentication, checkout and other service actions in demos are simulated. Motion studies provide downloadable React examples. The static PNG illustration collection was generated with OpenAI image generation.

See the included attribution files for Lucide, Three.js, fflate and fonts. External directory entries belong to their respective publishers.

## Browsing and tools

Open #playground to try the controls, #heroes for landing sections, #kits for React collections and #mockups to frame a local screenshot. Mockup uploads stay local. The three backdrop images were generated with OpenAI image generation. WebGL 2 enables the 3D view. The fallback is a flat proof.

Idea Studio is paused. The client entry points are hidden and the API returns 404 unless ODDKIT_IDEA_STUDIO=enabled. Existing browser drafts and credentials are preserved. When enabled, Idea Studio sends prompts to a single server-side OpenRouter free-model endpoint. Set OPENROUTER_API_KEY in Vercel for generation and redeploy. The system prompt supplies UI instructions. Model availability and quality vary. Chats and generated drafts persist locally in the browser.

Component detail pages expose generated presentation combinations. These reuse the functional base renderers and are not independent catalog listings.

## Browser checks

Install playwright-core and esbuild locally. With Microsoft Edge installed, run `node tests/market.cjs http://localhost:4891/` against a local server. The cloud AI response in this suite is a fixture. Run `node tests/routes.cjs http://localhost:4891/` for seven viewport widths. Reports and representative screenshots default to the temporary directory.

## Studio update

The Playground uses individual art direction for 119 samples. Each preview and corresponding standalone JSX export shares the same renderer. The studio photos of the monitor, laptop and phone are AI-generated mockup templates. Static studio mode projects uploaded designs into the screen. Choose Interactive 3D for rotation and WebM recording. Match edges stretches artwork. Fit preserves proportions and Fill crops. The Motion Easter egg video is provided by the project owner and excluded from the sample component license.

The photo gallery includes 15 generated scenes across five devices. Use Fit entire image for original proportions, Fill screen for manual cropping or Match edges for stretching. Backgrounds are generated, and angles.js stores the measured display corners.
