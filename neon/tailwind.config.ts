import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'sans': ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
				'mono': ['JetBrains Mono', 'monospace'],
				'display': ['Bebas Neue', 'Plus Jakarta Sans', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				vice: {
					pink: 'hsl(var(--vice-pink))',
					orange: 'hsl(var(--vice-orange))',
					gold: 'hsl(var(--vice-gold))',
					turquoise: 'hsl(var(--vice-turquoise))',
					purple: 'hsl(var(--vice-purple))',
				},
				// Mapped legacy tokens to Vice City palette
				neon: {
					green: 'hsl(var(--vice-pink))',
					blue: 'hsl(var(--vice-turquoise))',
				},
				terminal: {
					green: 'hsl(var(--vice-purple))',
				},
				dark: {
					bg: 'hsl(var(--dark-bg))',
					darker: 'hsl(var(--darker-bg))',
					console: 'hsl(var(--console-bg))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'blink': {
					'0%, 50%': { opacity: '1' },
					'51%, 100%': { opacity: '0' }
				},
				'glow-pulse': {
					'0%, 100%': {
						boxShadow: '0 0 24px hsl(328 96% 62% / 0.35)',
						borderColor: 'hsl(328 96% 62% / 0.6)'
					},
					'50%': {
						boxShadow: '0 0 36px hsl(22 96% 58% / 0.55)',
						borderColor: 'hsl(22 96% 58% / 0.8)'
					}
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'fade-in-up': {
					'0%': { transform: 'translateY(24px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' }
				},
				'slow-pan': {
					'0%, 100%': { transform: 'scale(1.04) translate3d(0, 0, 0)' },
					'50%': { transform: 'scale(1.08) translate3d(-1%, -1%, 0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'blink': 'blink 1s infinite',
				'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
				'float': 'float 4s ease-in-out infinite',
				'fade-in-up': 'fade-in-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
				'slow-pan': 'slow-pan 24s ease-in-out infinite'
			},
			boxShadow: {
				'neon': '0 10px 30px -10px hsl(328 96% 62% / 0.5)',
				'neon-strong': '0 14px 40px -8px hsl(328 96% 62% / 0.75)',
				'electric': '0 10px 30px -10px hsl(176 86% 50% / 0.5)',
				'sunset': '0 12px 36px -10px hsl(22 96% 58% / 0.55)',
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
