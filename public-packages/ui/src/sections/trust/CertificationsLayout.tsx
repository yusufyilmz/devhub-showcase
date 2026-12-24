import "./awards-section.css";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Separator } from "../../layout/separator";
import { SectionFrame } from "../../section/section-frame";
import { SectionHeading } from "../../section/section-heading";
import { safeLink as isWebLink } from "../../utils/safe-link";
import type { SectionProps } from "../types";

const certificationLabels = {
  en: {
    label: "Certifications & licenses",
    note: "Follow a credential link to review the issuer’s record.",
    verify: "Verify credential",
  },
  es: {
    label: "Certificaciones y licencias",
    note: "Abre el enlace de la credencial para consultar el registro del emisor.",
    verify: "Verificar credencial",
  },
  tr: {
    label: "Sertifikalar ve lisanslar",
    note: "Veren kuruluşun kaydını incelemek için belge bağlantısını açın.",
    verify: "Belgeyi doğrula",
  },
} as const;

type Certification = SectionProps["section"]["items"][number];

function CertificationCard({ item, verify }: { item: Certification; verify: string }) {
  const { body, details, period, title, url, value } = item;
  const metadata = Boolean(period || value || details?.some(Boolean));

  return (
    <Card asChild className="certification-card" interaction="static" layout="plain">
      <article>
        <h3>{title}</h3>
        {body && <p className="certification-muted">{body}</p>}
        {metadata && <Separator />}
        {period && <p>{period}</p>}
        {value && <p className="certification-muted">{value}</p>}
        {details?.filter(Boolean).map((detail, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: An owner can repeat a credential reference.
          <p className="certification-reference" key={index}>
            {detail}
          </p>
        ))}
        {isWebLink(url) && (
          <Button
            aria-label={`${verify}: ${title}`}
            className="certification-verify w-full"
            href={url}
            variant="outline"
          >
            {verify}
          </Button>
        )}
      </article>
    </Card>
  );
}

export function CertificationsLayout({
  language,
  section,
  eyebrow,
  note,
  verifyLabel,
}: SectionProps & { eyebrow?: string; note?: string; verifyLabel?: string }) {
  const labels = certificationLabels[language ?? "en"];

  return (
    <SectionFrame
      className="certifications-section scroll-mt-24"
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          eyebrow={eyebrow ?? labels.label}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      layout="awards-certifications"
      sectionType="awards"
    >
      <div className="certifications-content">
        {section.items.length > 0 && (
          <div className="certifications-grid">
            {section.items.map((item) => (
              <CertificationCard item={item} key={item.id} verify={verifyLabel ?? labels.verify} />
            ))}
          </div>
        )}
        {(note !== undefined || section.items.some((item) => isWebLink(item.url))) && (
          <p className="certification-muted">{note ?? labels.note}</p>
        )}
      </div>
    </SectionFrame>
  );
}
