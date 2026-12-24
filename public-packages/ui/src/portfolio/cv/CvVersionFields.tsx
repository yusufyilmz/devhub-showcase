"use client";
import { Button } from "../../actions/button";
import { EditorField } from "../../editors/portfolio-controls/PortfolioFields";
import { SelectField, SelectItem } from "../../forms/select";
import type { CvVersionFieldsViewProps } from "./types";
export function CvVersionFields({
  name,
  onNameChange,
  title,
  onTitleChange,
  summary,
  onSummaryChange,
  language,
  onLanguageChange,
  layout,
  layouts,
  onLayoutChange,
  children,
  order,
  onMoveUp,
  items,
}: CvVersionFieldsViewProps) {
  return (
    <section aria-label="CV version content" className="grid min-w-0 gap-s">
      <EditorField label="Version name" onChange={onNameChange} value={name} />
      <EditorField label="Version title" onChange={onTitleChange} value={title} />
      <EditorField label="Version summary" onChange={onSummaryChange} value={summary} />
      <SelectField label="Version language" onValueChange={onLanguageChange} value={language}>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="es">Español</SelectItem>
        <SelectItem value="tr">Türkçe</SelectItem>
      </SelectField>
      <SelectField label="Version layout" onValueChange={onLayoutChange} value={layout}>
        {layouts.map((item) => (
          <SelectItem key={item.id} value={item.id}>
            {item.name}
          </SelectItem>
        ))}
      </SelectField>
      {children}
      <h3>Export order</h3>
      <ol>
        {order.map((key, index) => (
          <li key={key}>
            {key}{" "}
            <Button
              disabled={index === 0}
              onClick={() => onMoveUp(index)}
              type="button"
              variant="outline"
            >
              Move {key} up
            </Button>
          </li>
        ))}
      </ol>
      <p>
        This is an independent snapshot. Deleting an item below affects only this version; duplicate
        a version before making a selection you may want to reuse.
      </p>
      {items.map((item) => (
        <div key={item.key}>
          {item.label}{" "}
          <Button onClick={item.onExclude} type="button" variant="outline">
            {item.action}
          </Button>
        </div>
      ))}
    </section>
  );
}
