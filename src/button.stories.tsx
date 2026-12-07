import type { Meta, StoryObj } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { Button } from "./react";
import { iconNames } from "./icons";
import type { ButtonColor, ButtonVariant } from "./button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "neutral", "error", "warning", "success"],
    },
    variant: { control: "select", options: ["fill", "outline", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill"] },
    startIcon: { control: "select", options: [null, ...iconNames] },
    endIcon: { control: "select", options: [null, ...iconNames] },
    label: { control: "text" },
  },
  args: {
    label: "Button",
    color: "primary",
    variant: "fill",
    size: "md",
    shape: "rounded",
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

/** The theme toolbar's value — every story passes it as the Button's mode. */
function useTheme() {
  const [{ theme }] = useGlobals();
  return (theme as "light" | "dark") ?? "light";
}

export const Playground: Story = {
  render: (args) => <Button {...args} mode={useTheme()} />,
};

const COLORS: ButtonColor[] = ["primary", "secondary", "neutral", "error", "warning", "success"];
const VARIANTS: ButtonVariant[] = ["fill", "outline", "ghost"];

const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
  alignItems: "center",
};

const headingStyle: React.CSSProperties = {
  margin: "0 0 8px",
  fontFamily: "sans-serif",
  fontSize: 13,
  fontWeight: 600,
};

export const AllColorsAndVariants: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const mode = useTheme();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {VARIANTS.map((variant) => (
          <div key={variant}>
            <h3 style={headingStyle}>{variant}</h3>
            <div style={rowStyle}>
              {COLORS.map((color) => (
                <Button key={color} label={color} color={color} variant={variant} mode={mode} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

export const AllSizes: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const mode = useTheme();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <h3 style={headingStyle}>fill, primary</h3>
          <div style={rowStyle}>
            <Button label="Small" size="sm" mode={mode} />
            <Button label="Medium" size="md" mode={mode} />
            <Button label="Large" size="lg" mode={mode} />
          </div>
        </div>
        <div>
          <h3 style={headingStyle}>outline, primary — dashed (default) vs solid</h3>
          <div style={rowStyle}>
            <Button label="Dashed" variant="outline" mode={mode} />
            <Button label="Solid" variant="outline" dashed={false} mode={mode} />
          </div>
        </div>
        <div>
          <h3 style={headingStyle}>pill</h3>
          <div style={rowStyle}>
            <Button label="Small" size="sm" shape="pill" mode={mode} />
            <Button label="Medium" size="md" shape="pill" mode={mode} />
            <Button label="Large" size="lg" shape="pill" mode={mode} />
          </div>
        </div>
      </div>
    );
  },
};

export const WithIcons: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={rowStyle}>
        <Button label="Share" startIcon="Share" mode={mode} />
        <Button label="Next" endIcon="ChevronRight" mode={mode} />
        <Button label="Add card" startIcon="Plus" endIcon="Check" mode={mode} />
        <Button label={null} startIcon="Scan" mode={mode} />
        <Button label="Scan" variant="outline" startIcon="Scan" mode={mode} />
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={rowStyle}>
        <Button label="Fill" disabled mode={mode} />
        <Button label="Outline" variant="outline" disabled mode={mode} />
        <Button label="Ghost" variant="ghost" disabled mode={mode} />
      </div>
    );
  },
};
