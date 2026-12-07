import type { Meta, StoryObj } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { Input } from "./react";
import { iconNames } from "./icons";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["field", "filled", "search"] },
    startIcon: { control: "select", options: [null, ...iconNames] },
    endIcon: { control: "select", options: [null, ...iconNames] },
    label: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
  },
  args: {
    label: "Name",
    placeholder: "Islam Sayed",
    size: "md",
    variant: "field",
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

/** The theme toolbar's value — every story passes it as the Input's mode. */
function useTheme() {
  const [{ theme }] = useGlobals();
  return (theme as "light" | "dark") ?? "light";
}

export const Playground: Story = {
  render: (args) => (
    <div style={{ maxWidth: 480 }}>
      <Input {...args} mode={useTheme()} />
    </div>
  ),
};

const headingStyle: React.CSSProperties = {
  margin: "0 0 8px",
  fontFamily: "sans-serif",
  fontSize: 13,
  fontWeight: 600,
};

export const AllVariantsAndSizes: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 560 }}>
        {(["field", "filled", "search"] as const).map((variant) => (
          <div key={variant}>
            <h3 style={headingStyle}>{variant}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Input label="Small" placeholder="Small" size="sm" variant={variant} mode={mode} />
              <Input label="Medium" placeholder="Medium" size="md" variant={variant} mode={mode} />
              <Input label="Large" placeholder="Large" size="lg" variant={variant} mode={mode} />
            </div>
          </div>
        ))}
      </div>
    );
  },
};

export const WithIconsAndError: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 560 }}>
        <Input
          variant="search"
          placeholder="Search contacts..."
          startIcon="Sliders"
          endIcon="Search"
          mode={mode}
        />
        <Input
          label="Phone"
          placeholder="+20 109 212 4608"
          startIcon="Call"
          mode={mode}
        />
        <Input
          label="Email"
          placeholder="you@example.com"
          error="Enter a valid email address"
          mode={mode}
        />
        <Input label="Disabled" placeholder="Can't type here" disabled mode={mode} />
        <Input label="Notes" placeholder="Write something..." multiline mode={mode} />
      </div>
    );
  },
};
