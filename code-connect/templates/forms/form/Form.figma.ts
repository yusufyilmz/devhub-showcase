// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4270
// source=packages/ui/src/forms/form/form.tsx
// component=Form

import figma from "figma";

const instance = figma.selectedInstance;
const field = instance.findInstance("MyDevStudio / TextField");
const fieldProps = field.type === "INSTANCE" ? field.executeTemplate().metadata.props : undefined;
const action = instance.findInstance("MyDevStudio / Button");
const submitLabel = action.type === "INSTANCE" ? action.getString("Label") : undefined;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <Form {...form}>
      <form className="grid justify-items-start gap-md" onSubmit={form.handleSubmit(onSubmit)}>
        ${fieldProps ? figma.code`<TextField${renderProp("label", fieldProps.label)}${renderProp("helperText", fieldProps.message)}${renderProp("placeholder", fieldProps.text)} {...form.register("name")} />` : undefined}
        ${submitLabel ? figma.code`<Button type="submit">{${JSON.stringify(submitLabel)}}</Button>` : undefined}
      </form>
    </Form>
  `,
  id: "mydevstudio-form",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Form } from "@shared/ui/form";',
    'import { TextField } from "@shared/ui/text-field";',
  ],
};
