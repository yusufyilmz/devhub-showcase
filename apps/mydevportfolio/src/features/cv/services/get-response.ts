import template from "@internal/assistant/cv.hbs";
import { createCvResponse } from "@internal/assistant/cv-response";

export const cvResponse = createCvResponse(template);
