import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    // Matrix stories are wide; the playground centers itself.
    layout: "padded",
  },
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Karty theme mode — the mode every story passes to its component",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? "light";
      const dark = theme === "dark";
      return (
        <div
          style={{
            background: dark ? "#000000" : "#FFFFFF",
            color: dark ? "#D6D6D6" : "#333333",
            minHeight: "100vh",
            padding: 24,
            boxSizing: "border-box",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
