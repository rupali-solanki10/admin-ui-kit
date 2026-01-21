/**
 * Design Tokens - Single Source of Truth for Styling
 * All design decisions should reference these tokens
 */

export const tokens = {
    // ========== COLORS ==========
    colors: {
        // Primary
        primary: {
            50: "#eff6ff",
            100: "#dbeafe",
            200: "#bfdbfe",
            300: "#93c5fd",
            400: "#60a5fa",
            500: "#3b82f6",
            600: "#2563eb",
            700: "#1d4ed8",
            800: "#1e40af",
            900: "#1e3a8a",
        },

        // Neutral/Gray
        neutral: {
            50: "#f9fafb",
            100: "#f3f4f6",
            200: "#e5e7eb",
            300: "#d1d5db",
            400: "#9ca3af",
            500: "#6b7280",
            600: "#4b5563",
            700: "#374151",
            800: "#1f2937",
            900: "#111827",
        },

        // Semantic Colors
        success: {
            50: "#f0fdf4",
            100: "#dcfce7",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
        },

        error: {
            50: "#fef2f2",
            100: "#fee2e2",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
        },

        warning: {
            50: "#fffbeb",
            100: "#fef3c7",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
        },

        info: {
            50: "#eff6ff",
            100: "#dbeafe",
            500: "#3b82f6",
            600: "#2563eb",
            700: "#1d4ed8",
        },

        // Base colors
        white: "#ffffff",
        black: "#000000",

        // Surface colors
        background: "#f6f8fa",
        surface: "#ffffff",
        border: "#e6e9ef",
    },

    // ========== TYPOGRAPHY ==========
    typography: {
        fontFamily: {
            sans: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            mono: '"Roboto Mono", "Courier New", monospace',
        },

        fontSize: {
            xs: "12px",
            sm: "13px",
            base: "14px",
            md: "15px",
            lg: "16px",
            xl: "18px",
            "2xl": "20px",
            "3xl": "24px",
            "4xl": "30px",
            "5xl": "36px",
        },

        fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700,
        },

        lineHeight: {
            tight: 1.25,
            normal: 1.5,
            relaxed: 1.75,
        },

        letterSpacing: {
            tight: "-0.02em",
            normal: "0",
            wide: "0.02em",
        },
    },

    // ========== SPACING ==========
    spacing: {
        0: "0px",
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "20px",
        6: "24px",
        7: "28px",
        8: "32px",
        10: "40px",
        12: "48px",
        16: "64px",
        20: "80px",
        24: "96px",
    },

    // ========== BORDER RADIUS ==========
    borderRadius: {
        none: "0px",
        sm: "4px",
        base: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        full: "9999px",
    },

    // ========== SHADOWS ==========
    shadows: {
        none: "none",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
        base: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
        md: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
        lg: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
        xl: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    },

    // ========== Z-INDEX ==========
    zIndex: {
        base: 0,
        dropdown: 100,
        sticky: 200,
        overlay: 300,
        modal: 400,
        popover: 500,
        tooltip: 600,
        notification: 700,
    },

    // ========== TRANSITIONS ==========
    transitions: {
        duration: {
            fast: "150ms",
            base: "200ms",
            slow: "300ms",
        },
        timing: {
            ease: "ease",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
            linear: "linear",
        },
    },

    // ========== BREAKPOINTS ==========
    breakpoints: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
    },
} as const;

// Type exports for TypeScript users
export type ColorScale = keyof typeof tokens.colors.primary;
export type Spacing = keyof typeof tokens.spacing;
export type FontSize = keyof typeof tokens.typography.fontSize;
export type FontWeight = keyof typeof tokens.typography.fontWeight;
export type BorderRadius = keyof typeof tokens.borderRadius;
export type Shadow = keyof typeof tokens.shadows;
export type ZIndex = keyof typeof tokens.zIndex;
