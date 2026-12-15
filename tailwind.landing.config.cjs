// Tailwind config for the precompiled landing-page stylesheet (assets/landing.css).
// Same tokens as the CDN config every other page uses (BNL Plus brand system).
// Rebuilt by `npm run generate`.
module.exports = {
  content: ["./start.html", "./welcome.html"],
  theme: {
    extend: {
      colors: { ink: "#171717", graphite: "#333333", stone: "#767676", line: "#D7D7D4", mist: "#ECECEA", canvas: "#F7F7F5" },
      fontFamily: { display: ["Archivo", "Inter", "sans-serif"], body: ["Inter", "sans-serif"] },
    },
  },
};
