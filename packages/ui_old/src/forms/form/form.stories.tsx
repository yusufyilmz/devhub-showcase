import { useState } from "react";
import { useForm } from "react-hook-form";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Button } from "../../actions/button";
import { TextField } from "../text-field";
import { Form } from "./form";

function ProjectForm({ localized = false }: { localized?: boolean }) {
  const form = useForm({ defaultValues: { name: "" } });
  const [saved, setSaved] = useState("");
  return (
    <Form {...form}>
      <form
        className="grid w-full justify-items-start gap-md"
        lang={localized ? "tr" : "en"}
        onSubmit={form.handleSubmit(({ name }) => setSaved(name))}
        style={{ maxWidth: localized ? 254 : 240 }}
      >
        <TextField
          helperText={
            localized
              ? "Yayımlamadan önce daha sonra değiştirebilirsiniz."
              : "You can change this before you publish."
          }
          label={localized ? "Yayımlamak istediğiniz portfolyonun tam proje adı" : "Project name"}
          placeholder="Enter a name"
          {...form.register("name")}
        />
        <Button type="submit">{localized ? "Değişiklikleri kaydet" : "Save changes"}</Button>
        {saved && <output>{saved}</output>}
      </form>
    </Form>
  );
}

const meta = { component: ProjectForm, title: "UI Old/Forms/Form" } satisfies Meta<
  typeof ProjectForm
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedLayout: Story = {
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Project name" }), "Portfolio");
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Portfolio");
  },
};

export const LocalizedLayout: Story = { args: { localized: true } };
