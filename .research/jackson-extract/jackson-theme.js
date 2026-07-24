// React Theme — extracted from https://jacksonpizza.co.kr/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '30': string;
    '105.6': string;
    '74.8': string;
    '70.4': string;
    '57.2': string;
    '52.8': string;
    '48.4': string;
    '35.2': string;
    '26.4': string;
    '24.64': string;
    '22.88': string;
    '21.12': string;
 *   };
 *   space: {
    '2': string;
    '26': string;
    '30': string;
    '49': string;
    '62': string;
    '67': string;
    '79': string;
    '83': string;
    '97': string;
    '106': string;
    '115': string;
    '123': string;
    '132': string;
    '140': string;
    '146': string;
    '157': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#960000",
    "secondary": "#fbb300",
    "accent": "#ea0a2a",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#121212",
    "neutral100": "#000000",
    "neutral200": "#ffffff",
    "neutral300": "#333333",
    "neutral400": "#666666",
    "neutral500": "#dfdfdf",
    "neutral600": "#d4d4d4",
    "neutral700": "#212121",
    "neutral800": "#7f7f7f",
    "neutral900": "#8a8a8a"
  },
  "fonts": {
    "body": "'SUIT', sans-serif"
  },
  "fontSizes": {
    "30": "30px",
    "105.6": "105.6px",
    "74.8": "74.8px",
    "70.4": "70.4px",
    "57.2": "57.2px",
    "52.8": "52.8px",
    "48.4": "48.4px",
    "35.2": "35.2px",
    "26.4": "26.4px",
    "24.64": "24.64px",
    "22.88": "22.88px",
    "21.12": "21.12px"
  },
  "space": {
    "2": "2px",
    "26": "26px",
    "30": "30px",
    "49": "49px",
    "62": "62px",
    "67": "67px",
    "79": "79px",
    "83": "83px",
    "97": "97px",
    "106": "106px",
    "115": "115px",
    "123": "123px",
    "132": "132px",
    "140": "140px",
    "146": "146px",
    "157": "157px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "xl": "20px",
    "full": "50px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.3) 0px 1px 3px 0px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#960000",
      "light": "hsl(0, 100%, 44%)",
      "dark": "hsl(0, 100%, 14%)"
    },
    "secondary": {
      "main": "#fbb300",
      "light": "hsl(43, 100%, 64%)",
      "dark": "hsl(43, 100%, 34%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#ea0a2a"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#121212"
    }
  },
  "typography": {
    "fontFamily": "'SUIT', sans-serif",
    "h1": {
      "fontSize": "48.4px",
      "fontWeight": "700",
      "lineHeight": "72.6px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0.3) 0px 1px 3px 0px"
  ]
};

export default theme;
