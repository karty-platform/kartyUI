import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import {
  Avatar,
  BottomSheet,
  Button,
  Checkbox,
  ColorField,
  ContactCard,
  EmptyState,
  ErrorState,
  Flag,
  KartyCard,
  LoadingState,
  PageIndicator,
  QrHealthGauge,
} from "./react";
import { flagCodes } from "./flags";
import { qrScanHealth } from "./qr-health";
import type { ThemeMode } from "./theme";

const meta: Meta = {
  title: "Components/All",
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj;

/** The theme toolbar's value — every story passes it as the mode. */
function useTheme(): ThemeMode {
  const [{ theme }] = useGlobals();
  return (theme as ThemeMode) ?? "light";
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "center",
};

const headingStyle: React.CSSProperties = {
  margin: "0 0 8px",
  fontFamily: "sans-serif",
  fontSize: 13,
  fontWeight: 600,
};

const columnStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 20,
  maxWidth: 420,
};

export const CheckboxStates: Story = {
  render: () => <CheckboxDemo mode={useTheme()} />,
};

/** Interactive state lives in its own component: Storybook hooks
 * (useGlobals, via useTheme) and React hooks (useState) cannot share
 * one story render function. */
function CheckboxDemo({ mode }: { mode: ThemeMode }) {
  const [a, setA] = useState(false);
  const [b, setB] = useState(true);
  return (
    <div style={rowStyle}>
      <Checkbox checked={a} onToggle={() => setA(!a)} mode={mode} />
      <Checkbox checked={b} onToggle={() => setB(!b)} mode={mode} />
      <Checkbox checked disabled mode={mode} />
      <Checkbox checked={false} mode={mode} />
    </div>
  );
}

export const Avatars: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={rowStyle}>
        <Avatar size={24} name="Islam Sayed" mode={mode} />
        <Avatar size={40} name="Islam Sayed" mode={mode} />
        <Avatar size={56} name="هيثم طارق" mode={mode} />
        <Avatar size={40} mode={mode} />
        <Avatar size={40} name="Islam Sayed" color="#AC795C" backgroundColor="#F3EBE7" mode={mode} />
      </div>
    );
  },
};

export const Flags: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: 360 }}>
      {flagCodes.map((code) => (
        <div key={code} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <Flag code={code} size={32} />
          <span style={{ fontFamily: "sans-serif", fontSize: 11 }}>{code}</span>
        </div>
      ))}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Flag code="US" size={32} />
        <span style={{ fontFamily: "sans-serif", fontSize: 11 }}>US (fallback)</span>
      </div>
    </div>
  ),
};

export const PageIndicators: Story = {
  render: () => <PageIndicatorDemo mode={useTheme()} />,
};

function PageIndicatorDemo({ mode }: { mode: ThemeMode }) {
  const [index, setIndex] = useState(1);
  return (
    <div style={columnStyle}>
      <PageIndicator currentIndex={index} total={4} onSelect={setIndex} mode={mode} />
      <PageIndicator currentIndex={0} total={1} onSelect={() => {}} mode={mode} />
    </div>
  );
}

export const FeedbackStates: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={columnStyle}>
        <EmptyState
          title="No cards yet"
          message="Create your first card and share it with a QR."
          icon="AddCircle"
          actionLabel="Add a card"
          onAction={() => {}}
          mode={mode}
        />
        <ErrorState onRetry={() => {}} mode={mode} />
        <LoadingState mode={mode} />
      </div>
    );
  },
};

export const ContactCards: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={columnStyle}>
        <ContactCard
          name="Islam Ahmed"
          jobTitle="Product Manager"
          company="Dreamy"
          countryCode="EG"
          onPress={() => {}}
          mode={mode}
        />
        <ContactCard name="هيثم طارق" countryCode="EG" mode={mode} />
        <ContactCard
          name="Hany Khalata"
          jobTitle="Designer"
          badgeLabel="From Phone"
          trailing={<Checkbox checked={false} mode={mode} />}
          mode={mode}
        />
      </div>
    );
  },
};

export const ColorFields: Story = {
  render: () => <ColorFieldDemo mode={useTheme()} />,
};

function ColorFieldDemo({ mode }: { mode: ThemeMode }) {
  const [value, setValue] = useState("#AC795C");
  const [bad, setBad] = useState("not-a-color");
  return (
    <div style={columnStyle}>
      <ColorField
        label="Brand color"
        hint="Hex color for the card background."
        value={value}
        placeholder="#000000"
        onChangeText={setValue}
        mode={mode}
      />
      <ColorField
        label="Foreground"
        hint="Invalid values show no swatch."
        value={bad}
        placeholder="#FFFFFF"
        onChangeText={setBad}
        mode={mode}
      />
    </div>
  );
}

export const BottomSheets: Story = {
  render: () => <BottomSheetDemo mode={useTheme()} />,
};

function BottomSheetDemo({ mode }: { mode: ThemeMode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button label="Open sheet" onClick={() => setOpen(true)} mode={mode} />
      <BottomSheet visible={open} onClose={() => setOpen(false)} mode={mode}>
        <div style={{ fontFamily: "sans-serif", fontSize: 15, paddingBottom: 16 }}>
          Drag the grabber down, tap the backdrop, or press Escape to close.
        </div>
        <Button label="Done" onClick={() => setOpen(false)} mode={mode} />
      </BottomSheet>
    </div>
  );
}

export const KartyCards: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={columnStyle}>
        <KartyCard
          name="Islam Sayed"
          jobTitle="UI/UX Engineer"
          company="Dreamy"
          notes="Design. Engineer. Build."
          onQrPress={() => {}}
          mode={mode}
        />
        <KartyCard
          name="Islam Sayed"
          jobTitle="UI/UX Engineer"
          company="Dreamy"
          notes="Design. Engineer. Build."
          brandColor="#2487A4"
          mode={mode}
        />
        <KartyCard
          name="Hany Khalata"
          jobTitle="Designer"
          badgeLabel="From Phone"
          mode={mode}
        />
      </div>
    );
  },
};

export const QrHealthGauges: Story = {
  render: () => {
    const mode = useTheme();
    return (
      <div style={rowStyle}>
        <QrHealthGauge health={qrScanHealth("K1\x1fIslam")} mode={mode} />
        <QrHealthGauge health={qrScanHealth("x".repeat(200))} mode={mode} />
        <QrHealthGauge health={qrScanHealth("x".repeat(900))} mode={mode} />
      </div>
    );
  },
};
