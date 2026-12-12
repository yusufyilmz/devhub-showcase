import { type ReactNode, useId, useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import { Button } from "../actions/button";
import { Calendar } from "./calendar";
import { Checkbox } from "./checkbox";
import { FileUpload } from "./file-upload";
import { Input } from "./input";
import { InputOTP } from "./input-otp";
import { Label } from "./label";
import { ProductOptionSelector } from "./product-option-selector";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { SettingsRow } from "./settings-row";
import { Slider } from "./slider";
import { Switch } from "./switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { TextField } from "./text-field";
import { Textarea } from "./textarea";

const meta = { parameters: { layout: "padded" } } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const copy = {
  error: "This project name is already in use.",
  helper: "Choose a unique project name.",
  uploadError: "Choose a PDF file.",
};

const colourOptions = [
  { label: "Tomato", swatch: "#ea6852", value: "tomato" },
  { label: "Pea", swatch: "#5eac79", value: "pea" },
  { disabled: true, label: "Lemon", swatch: "#f0ca55", value: "lemon" },
];

function Specimens({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid gap-md rounded-lg border border-border bg-card p-md text-card-foreground">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="grid min-w-0 items-start gap-lg sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Visibility() {
  const id = useId();
  return (
    <RadioGroup aria-label="Visibility" defaultValue="public">
      {["Public", "Unlisted", "Password protected"].map((label, index) => (
        <div className="flex items-center gap-xs" key={label}>
          <RadioGroupItem
            disabled={index === 2}
            id={`${id}-${index}`}
            value={label.toLowerCase()}
          />
          <Label htmlFor={`${id}-${index}`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  );
}

function Density({ value = "comfortable" }: { value?: string }) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger aria-label="Display density" className="w-full max-w-49">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="comfortable">Comfortable</SelectItem>
        <SelectItem value="compact">Compact</SelectItem>
        <SelectItem disabled value="extra">
          Extra compact
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

export const Selection: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Public" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("radio", { name: "Unlisted" })).toHaveFocus();
    await userEvent.keyboard(" ");
    await waitFor(() => expect(canvas.getByRole("radio", { name: "Unlisted" })).toBeChecked());
    await expect(canvas.getByRole("radio", { name: "Password protected" })).toBeDisabled();

    const swatches = canvas.getByRole("group", { name: "Colour swatches" });
    const pea = canvas
      .getAllByRole("radio", { name: "Pea" })
      .find((option) => swatches.contains(option));
    if (!pea) throw new Error("Missing Pea swatch");
    await userEvent.click(pea);
    await expect(pea).toBeChecked();

    const density = canvas.getByRole("combobox", { name: "Display density" });
    await userEvent.click(density);
    await expect(await screen.findByRole("option", { name: "Extra compact" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(screen.getByRole("option", { name: "Compact" }));
    await expect(density).toHaveTextContent("Compact");
  },
  render: () => (
    <div className="grid max-w-5xl gap-lg">
      <Specimens title="Selection">
        <Visibility />
        <Density />
        <ProductOptionSelector
          defaultValue="tomato"
          description="Choose a variant."
          label="Colour pills"
          options={colourOptions}
        />
        <ProductOptionSelector
          defaultValue="tomato"
          description="Choose a variant."
          label="Colour swatches"
          options={colourOptions}
          variant="swatches"
        />
      </Specimens>
    </div>
  ),
};

function FocusFields() {
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  return (
    <>
      <div className="grid max-w-64 gap-xs">
        <Input aria-label="Project title" placeholder="Project name" />
        <Input
          aria-label="Portfolio title"
          placeholder="Project name"
          ref={inputRef}
          size="portfolio"
        />
        <Button
          className="w-fit"
          onClick={() => inputRef.current?.focus()}
          size="sm"
          type="button"
          variant="outline"
        >
          Focus portfolio title
        </Button>
      </div>
      <div className="grid max-w-64 gap-xs">
        <Textarea aria-label="Project description" placeholder="Add a short description" />
        <Textarea
          aria-label="Portfolio description"
          placeholder="Add a short description"
          ref={textareaRef}
          size="portfolio"
        />
        <Button
          className="w-fit"
          onClick={() => textareaRef.current?.focus()}
          size="sm"
          type="button"
          variant="outline"
        >
          Focus portfolio description
        </Button>
      </div>
    </>
  );
}

function FieldStatesExample() {
  const [projectName, setProjectName] = useState("Untitled project");
  const [showError, setShowError] = useState(false);
  const [code, setCode] = useState("12");
  const [codeInvalid, setCodeInvalid] = useState(false);
  const [fileError, setFileError] = useState(false);

  return (
    <div className="grid max-w-5xl gap-lg">
      <Specimens title="Focus">
        <FocusFields />
      </Specimens>
      <Specimens title="Validation">
        <div className="grid max-w-64 gap-xs">
          <TextField
            error={showError ? copy.error : undefined}
            helperText={copy.helper}
            label="Project name"
            onChange={(event) => {
              setProjectName(event.currentTarget.value);
              setShowError(false);
            }}
            value={projectName}
          />
          <Button
            className="w-fit"
            onClick={() => setShowError(!showError)}
            size="sm"
            type="button"
            variant="outline"
          >
            {showError ? "Clear error" : "Show error"}
          </Button>
        </div>
        <div className="grid gap-xs">
          <InputOTP
            aria-label="Verification code"
            invalid={codeInvalid}
            onChange={(value) => {
              setCode(value);
              setCodeInvalid(false);
            }}
            value={code}
          />
          <div className="flex flex-wrap gap-xs">
            <Button
              onClick={() => {
                setCode("123456");
                setCodeInvalid(false);
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              Fill demo code
            </Button>
            <Button onClick={() => setCodeInvalid(true)} size="sm" type="button" variant="outline">
              Mark code invalid
            </Button>
            <Button
              onClick={() => {
                setCode("12");
                setCodeInvalid(false);
              }}
              size="sm"
              type="button"
              variant="outline"
            >
              Reset code
            </Button>
          </div>
        </div>
        <form className="grid max-w-80 gap-xs" onReset={() => setFileError(false)}>
          <FileUpload
            accept=".pdf,application/pdf"
            error={fileError ? copy.uploadError : undefined}
            helperText="PDF under 5 MB."
            label="Your CV file"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              setFileError(Boolean(file && !file.name.toLowerCase().endsWith(".pdf")));
            }}
          />
          <Button className="w-fit" size="sm" type="reset" variant="outline">
            Reset file
          </Button>
        </form>
      </Specimens>
    </div>
  );
}

export const FieldStates: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Focus portfolio title" }));
    await expect(canvas.getByRole("textbox", { name: "Portfolio title" })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Show error" }));
    await expect(canvas.getByRole("alert")).toHaveTextContent(copy.error);
    await userEvent.click(canvas.getByRole("button", { name: "Clear error" }));
    await expect(canvas.queryByRole("alert")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Fill demo code" }));
    await expect(canvas.getByRole("textbox", { name: "Verification code" })).toHaveValue("123456");
    await userEvent.click(canvas.getByRole("button", { name: "Mark code invalid" }));
    await expect(canvas.getByRole("textbox", { name: "Verification code" })).toBeInvalid();
  },
  render: () => <FieldStatesExample />,
};

function DateAndSliderExamples() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 5));
  return (
    <Specimens title="Calendar and sliders">
      <Calendar
        defaultMonth={new Date(2026, 11, 1)}
        disabled={new Date(2026, 11, 10)}
        mode="single"
        onSelect={setDate}
        selected={date}
        today={new Date(2026, 11, 6)}
      />
      <div className="grid max-w-64 gap-lg">
        <Slider aria-label="Brightness" defaultValue={[50]} step={5} />
        <Slider aria-label="Price range" defaultValue={[25, 75]} minStepsBetweenThumbs={1} />
        <Slider aria-label="Unavailable brightness" defaultValue={[35]} disabled />
        <div className="flex h-44">
          <Slider aria-label="Volume" defaultValue={[45]} orientation="vertical" />
        </div>
      </div>
    </Specimens>
  );
}

export const DirectManipulation: Story = {
  play: async ({ canvas, userEvent }) => {
    const nextMonth = canvas.getByRole("button", { name: /next month/i });
    await userEvent.click(nextMonth);
    await expect(canvas.getByRole("grid", { name: "January 2027" })).toBeInTheDocument();
    await expect(nextMonth).toHaveFocus();

    const minimum = canvas.getByRole("slider", { name: "Price range 1" });
    await userEvent.click(minimum);
    await userEvent.keyboard("{ArrowRight}");
    await expect(minimum).toHaveAttribute("aria-valuenow", "26");
    await expect(canvas.getByRole("slider", { name: "Price range 2" })).toHaveAttribute(
      "aria-valuenow",
      "75",
    );
  },
  render: () => <DateAndSliderExamples />,
};

function ThemeExamples() {
  return (
    <div className="grid max-w-5xl gap-lg">
      <Specimens title="Theme and narrow fields">
        <div className="grid max-w-60 gap-md">
          <div className="flex items-center gap-xs">
            <Checkbox defaultChecked id="review-checkbox" />
            <Label htmlFor="review-checkbox">Checked</Label>
            <Switch aria-label="Enabled setting" defaultChecked />
            <Switch aria-label="Unavailable setting" disabled />
          </div>
          <Density value="compact" />
          <TextField
            error="Bu proje adı zaten kullanılıyor. Farklı bir ad yazın."
            label="Yayımlamak istediğiniz portfolyonun tam proje adı"
          />
          <FileUpload
            filename="portfolio-publishing-guide-with-a-long-filename.pdf"
            label="Your CV file"
          />
        </div>
        <div className="grid max-w-83 gap-md">
          <Tabs defaultValue="security">
            <TabsList aria-label="Settings sections" variant="line">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger disabled value="billing">
                Billing
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">Update your profile and preferences.</TabsContent>
            <TabsContent value="security">Manage your password and sign-in.</TabsContent>
          </Tabs>
          <SettingsRow
            description="Yayımladığınız değişikliklerin e-posta özetini alın."
            title="Yayın bildirimleri"
            variant="switch"
          />
          <Visibility />
          <ProductOptionSelector
            defaultValue="pea"
            label="Colour"
            options={colourOptions}
            variant="swatches"
          />
        </div>
      </Specimens>
    </div>
  );
}

export const ThemeAndNarrowFields: Story = { render: () => <ThemeExamples /> };
