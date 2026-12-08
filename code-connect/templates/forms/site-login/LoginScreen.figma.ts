// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1316-2169
// source=packages/ui/src/forms/site-login/login-panel.tsx
// component=LoginPanel

import figma from "figma";

const instance = figma.selectedInstance;
const eyebrow = instance.getString("Eyebrow");
const title = instance.getString("Title");
const description = instance.getString("Description");
const showHeading = instance.getBoolean("Show heading");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <LoginPanel${renderProp("eyebrow", eyebrow)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showHeading", showHeading ? undefined : false)}
      backHref={backHref}
      backLabel={backLabel}
      googleAction={signInWithGoogle}
      notice={privacyNotice}
      sessionEndpoint={sessionEndpoint}
      showProviderIcon={false}
      submitLabel={submitLabel}
      successPath={successPath}
    />
  `,
  id: "mydevstudio-login-screen",
  imports: ['import { LoginPanel } from "@shared/ui/site-login";'],
};
