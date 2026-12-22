# ODDKIT

Design resource marketplace for React teams. Browse UI components, motion studies, 3D models, illustrations, icons and design resources.

## Development

Serve this folder with a static HTTP server such as `npx serve .`. Open the printed localhost address. No build step or environment variables are required.

## Deployment

Import the repository into Vercel with the Other framework preset and serve the repository root. Routes use URL fragments.

## Scope

Favorites, style guides, submissions and saved ideas use browser storage. Authentication, checkout and other service actions in demos are simulated. Motion studies provide downloadable React examples. The static PNG illustration collection was generated with OpenAI image generation.

See the included attribution files for Lucide, Three.js, fflate and fonts. External directory entries belong to their respective publishers.

## Browsing and tools

Open #playground to try the controls, #heroes for landing sections, #kits for React collections and #mockups to frame a local screenshot. Idea Studio matches a brief with an on-device multinomial classifier trained on bundled category descriptions. Supported browsers with an installed LanguageModel may also classify the brief using their native Prompt API. No cloud inference or API keys are required. Mockup uploads stay local.
