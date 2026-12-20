import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Input } from "../input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./index";

type ProjectValues = { name: string };

function ProjectFormExample({
  initialName = "",
  initiallySaved = false,
  showInitialError = false,
}: {
  initialName?: string;
  initiallySaved?: boolean;
  showInitialError?: boolean;
}) {
  const [saved, setSaved] = useState(initiallySaved ? initialName : undefined);
  const form = useForm<ProjectValues>({
    defaultValues: { name: initialName },
    mode: "onChange",
  });
  const { trigger } = form;

  useEffect(() => {
    if (showInitialError) trigger("name");
  }, [showInitialError, trigger]);

  return (
    <Form {...form}>
      <form
        className="grid w-80 max-w-full gap-md"
        noValidate
        onSubmit={form.handleSubmit((values) => setSaved(values.name))}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project name</FormLabel>
              <FormControl>
                <Input placeholder="Enter a name" {...field} />
              </FormControl>
              <FormDescription>Use a short, descriptive name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
          rules={{
            minLength: { message: "Use at least 3 characters.", value: 3 },
            required: "Enter a project name.",
          }}
        />
        <div className="flex justify-start">
          <Button type="submit">Save changes</Button>
        </div>
        {saved ? <p className="text-sm text-foreground">Saved: {saved}</p> : null}
      </form>
    </Form>
  );
}

const meta = {
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Forms/Form",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <ProjectFormExample /> };

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Enter a project name.");
    await userEvent.type(canvas.getByRole("textbox", { name: "Project name" }), "Studio site");
    await expect(canvas.queryByRole("alert")).toBeNull();
  },
  render: () => <ProjectFormExample />,
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Empty form", <ProjectFormExample key="Empty form" />],
        [
          "Validation error",
          <ProjectFormExample initialName="UI" key="Validation error" showInitialError />,
        ],
        [
          "Saved project",
          <ProjectFormExample initiallySaved initialName="Studio site" key="Saved project" />,
        ],
      ]}
    />
  ),
};
