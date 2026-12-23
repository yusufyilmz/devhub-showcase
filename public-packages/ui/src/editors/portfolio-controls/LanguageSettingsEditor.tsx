"use client";

import { Card } from "../../cards/card";
import { SelectField, SelectItem } from "../../forms/select";
import { languageSettingsEditorStyles } from "./styles";
import type { LanguageSettingsProps } from "./types";

export function LanguageSettingsEditor<Id extends string>({
  languages,
  portfolio,
  cv,
  onPortfolioChange,
  onCvChange,
}: LanguageSettingsProps<Id>) {
  const options = languages.map(({ id, name }) => (
    <SelectItem key={id} value={id}>
      {name}
    </SelectItem>
  ));
  return (
    <Card asChild layout="plain">
      <section className={languageSettingsEditorStyles.panel}>
        <h2>Portfolio and CV languages</h2>
        <SelectField
          label="Portfolio language"
          onValueChange={(value) => onPortfolioChange(value as Id)}
          value={portfolio}
        >
          {options}
        </SelectField>
        <SelectField
          label="CV language"
          onValueChange={(value) => onCvChange(value as Id)}
          value={cv}
        >
          {options}
        </SelectField>
        <p className={languageSettingsEditorStyles.description}>
          These settings translate headings, controls and dates. Write your biography, job
          descriptions and project details in the language you want to share. Your saved text is not
          automatically translated.
        </p>
        <p className={languageSettingsEditorStyles.description}>
          The Languages section lists languages you speak. Your studio and the platform homepage
          currently use English.
        </p>
      </section>
    </Card>
  );
}
