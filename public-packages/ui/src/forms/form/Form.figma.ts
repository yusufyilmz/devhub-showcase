// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4270
// source=public-packages/ui/src/forms/form/Form.tsx
// component=Form

import figma from "figma";

export default {
  example: figma.code`<Form {...form}>
  <form className="grid gap-md" noValidate onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="name"
      rules={{ required: "Enter a project name." }}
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
    />
    <Button type="submit">Save changes</Button>
  </form>
</Form>`,
  id: "mydevstudio-v2-form",
  imports: [
    'import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@mydevstudio/ui/form";',
    'import { Input } from "@mydevstudio/ui/input";',
    'import { Button } from "@mydevstudio/ui/button";',
    'import { useForm } from "react-hook-form";',
  ],
};
