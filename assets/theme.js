/* ZhKPaper — єдиний конфіг дизайн-системи (підключати ПІСЛЯ cdn.tailwindcss.com) */
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#022448",
        "primary-container": "#1e3a5f",
        "on-primary": "#ffffff",
        "on-primary-container": "#8aa4cf",
        "primary-fixed": "#d5e3ff",
        "primary-fixed-dim": "#adc8f5",
        "on-primary-fixed": "#001c3b",
        "on-primary-fixed-variant": "#2d486d",
        "secondary": "#565e74",
        "on-secondary": "#ffffff",
        "secondary-container": "#dae2fd",
        "on-secondary-container": "#5c647a",
        "secondary-fixed": "#dae2fd",
        "secondary-fixed-dim": "#bec6e0",
        "on-secondary-fixed": "#131b2e",
        "on-secondary-fixed-variant": "#3f465c",
        "tertiary": "#341f00",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#503300",
        "on-tertiary-container": "#c69b5f",
        "tertiary-fixed": "#ffddb2",
        "tertiary-fixed-dim": "#edbf7f",
        "on-tertiary-fixed": "#291800",
        "on-tertiary-fixed-variant": "#60410c",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "background": "#faf9fc",
        "on-background": "#1a1c1e",
        "surface": "#faf9fc",
        "on-surface": "#1a1c1e",
        "surface-variant": "#e3e2e6",
        "on-surface-variant": "#43474e",
        "surface-dim": "#dad9dd",
        "surface-bright": "#faf9fc",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f4f3f7",
        "surface-container": "#eeedf1",
        "surface-container-high": "#e9e7eb",
        "surface-container-highest": "#e3e2e6",
        "surface-tint": "#455f87",
        "outline": "#74777f",
        "outline-variant": "#c4c6cf",
        "inverse-surface": "#2f3033",
        "inverse-on-surface": "#f1f0f4",
        "inverse-primary": "#adc8f5",
        "industrial-orange": "#f97316",
        "industrial-navy": "#1e3a5f",
        "deep-navy": "#1e3a5f"
      },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px" },
      spacing: {
        "xs": "4px", "sm": "8px", "base": "8px", "md": "16px", "lg": "24px",
        "xl": "48px", "xxl": "80px", "gutter": "24px", "container-max": "1280px"
      },
      fontFamily: {
        "display-lg": ["Inter"], "display-lg-mobile": ["Inter"],
        "headline-md": ["Inter"], "headline-sm": ["Inter"],
        "body-lg": ["Inter"], "body-md": ["Inter"], "body-sm": ["Inter"],
        "label-md": ["Inter"], "label-sm": ["Inter"]
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-md": ["30px", { lineHeight: "38px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }]
      }
    }
  }
};
