import type { Meta, StoryObj } from "@storybook/react-vite";

import { Icon } from "./react";
import { iconNames } from "./icons";

const meta: Meta<typeof Icon> = {
  title: "Elements/Icons",
  component: Icon,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    name: { control: "select", options: iconNames },
    size: { control: "number", min: 12, max: 64, step: 2 },
  },
  args: {
    name: "Scan",
    size: 24,
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};

export const AllIcons: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
        gap: 16,
      }}
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontFamily: "sans-serif",
            fontSize: 11,
            textAlign: "center",
            wordBreak: "break-word",
          }}
        >
          <Icon name={name} size={28} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  ),
};
