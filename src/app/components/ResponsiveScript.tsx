const ResponsiveScript = () => {
  const scripting = `
    const handleResize = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', \`\${vh}px\`);
      
      const designWidth = 375;
      const designHeight = 667;
      const maxWidth = 768;
      const baseFontSize = 16;

      let screenWidth = window.innerWidth;
      if (screenWidth > maxWidth) {
        screenWidth = maxWidth;
      }
      const screenHeight = window.innerHeight;

      const screenAspectRatio = screenWidth / screenHeight;
      const designAspectRatio = designWidth / designHeight;

      let newSize;
      if (screenAspectRatio > designAspectRatio) {
        newSize = (screenHeight / designHeight) * baseFontSize;
      } else {
        newSize = (screenWidth / designWidth) * baseFontSize;
      }

      document.documentElement.style.fontSize = \`\${newSize}px\`;
    };

    handleResize();
    window.addEventListener("resize", handleResize);
  `;

  return (
    <script dangerouslySetInnerHTML={{ __html: scripting }} />
  );
};

export default ResponsiveScript; 