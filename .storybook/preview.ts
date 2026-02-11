import type { Preview } from "@storybook/react-vite";
import "../src/index.css";
import React from "react";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      disable: true,
    },
  },
  decorators: [
    (Story) =>
      React.createElement(
        "div",
        {
          style: {
            background:
              "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
            minHeight: "100vh",
            padding: "2rem",
            colorScheme: "light",
          },
          className: "storybook-glassmorphism-bg",
        },
        React.createElement(Story),
      ),
  ],
};

export default preview;
