const css = `
@font-face {
  font-family: "Orbitron";
  font-style: normal;
  font-weight: 400 900;
  font-display: swap;
  src: url("/local/fonts/orbitron-latin.woff2") format("woff2");
}
@font-face {
  font-family: "Share Tech Mono";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/local/fonts/share-tech-mono-latin.woff2") format("woff2");
}
`;
const style = document.createElement("style");
style.textContent = css;
document.head.appendChild(style);
