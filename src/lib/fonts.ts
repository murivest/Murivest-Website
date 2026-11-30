type FontOptions = {
  variable?: string;
  [option: string]: unknown;
};

type FontInstance = {
  className: string;
  variable: string;
};

function defineFont(className: string, variableClassName = "") {
  return (options: FontOptions = {}): FontInstance => ({
    className,
    variable: options.variable ? variableClassName : "",
  });
}

export const Cinzel = defineFont("font-cinzel");
export const Cormorant_Garamond = defineFont(
  "font-cormorant",
  "font-cormorant-variable"
);
export const Inter = defineFont("font-inter");
export const Jost = defineFont("font-jost");
export const Playfair_Display = defineFont("font-playfair-display");
