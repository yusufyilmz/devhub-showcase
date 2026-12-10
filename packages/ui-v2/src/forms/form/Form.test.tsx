// @vitest-environment jsdom

import { useForm } from "react-hook-form";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Input } from "../input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./Form";

type ProjectValues = { name: string };

function ProjectForm({ onValid }: { onValid: (values: ProjectValues) => void }) {
  const form = useForm<ProjectValues>({ defaultValues: { name: "" }, mode: "onChange" });
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onValid)}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>Use a short, descriptive name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
          rules={{ required: "Enter a project name." }}
        />
        <button type="submit">Save changes</button>
      </form>
    </Form>
  );
}

describe("Form", () => {
  afterEach(cleanup);

  it("labels the control and describes it with the helper text", () => {
    render(<ProjectForm onValid={vi.fn()} />);
    const input = screen.getByRole("textbox", { name: "Project name" });
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy.split(" ")[0] ?? "")?.textContent).toBe(
      "Use a short, descriptive name.",
    );
    expect(input.getAttribute("aria-invalid")).toBe("false");
  });

  it("shows the required message as an alert when submitted empty", async () => {
    const onValid = vi.fn();
    render(<ProjectForm onValid={onValid} />);
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe("Enter a project name.");
    const input = screen.getByRole("textbox", { name: "Project name" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toContain(alert.id);
    expect(onValid).not.toHaveBeenCalled();
  });

  it("clears the message once the field is filled and submits the values", async () => {
    const onValid = vi.fn();
    render(<ProjectForm onValid={onValid} />);
    const input = screen.getByRole("textbox", { name: "Project name" });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await screen.findByRole("alert");
    fireEvent.change(input, { target: { value: "Studio site" } });
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(onValid).toHaveBeenCalledTimes(1));
    expect(onValid.mock.calls[0]?.[0]).toEqual({ name: "Studio site" });
  });
});
