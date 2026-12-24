import type { DesignModel, DesignModelRequest, DesignProvider } from "../design-model";

// A deterministic stand-in for a model. It builds a small recipe from the first sentences of
// the brief and never makes a network call. Usage is estimated from the text length.
export function createFakeDesignModel(
  model: string,
  provider: DesignProvider = "openai",
): DesignModel {
  return {
    async generate(request: DesignModelRequest) {
      const { brief } = JSON.parse(request.input) as { brief: string };
      const [first = "", second = ""] = brief.split(/(?<=[.!?])\s+/);
      const json = {
        language: /[çğıöşü]/i.test(brief) ? "tr" : "en",
        missingFacts: [],
        pages: [
          {
            layout: "cover",
            sections: [
              {
                body: "",
                heading: first.slice(0, 120),
                items: [],
                label: "",
                scene: "intro-centered",
                surface: "plain",
                target: "",
                width: "contained",
              },
              {
                body: second.slice(0, 3000),
                heading: "",
                items: [],
                label: "",
                scene: "prose",
                surface: "plain",
                target: "",
                width: "contained",
              },
              {
                body: "",
                heading: "",
                items: [],
                label: "Contact",
                scene: "action",
                surface: "plain",
                target: "",
                width: "contained",
              },
            ],
            slug: "home",
            title: "Home",
          },
        ],
        summary: "Dry-run draft.",
        title: first.slice(0, 60) || "Fictional site",
      };
      return {
        json,
        model,
        provider,
        usage: {
          inputTokens: Math.ceil((request.input.length + request.instructions.length) / 4),
          outputTokens: Math.ceil(JSON.stringify(json).length / 4),
        },
      };
    },
    model,
    provider,
  };
}
