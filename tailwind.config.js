/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./composables/**/*.{js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  darkMode: ["class"],
  theme: {
  	extend: {
  		screens: {
  			md: '811px'
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'ui-sans-serif',
  				'system-ui',
  				'sans-serif'
  			],
  			serif: [
  				'Newsreader',
  				'ui-serif',
  				'Georgia',
  				'serif'
  			],
  			mono: [
  				'JetBrains Mono',
  				'ui-monospace',
  				'SFMono-Regular',
  				'monospace'
  			],
  			rounded: [
  				'Nunito',
  				'ui-sans-serif',
  				'system-ui',
  				'sans-serif'
  			],
  			body: [
  				'Inter',
  				'ui-sans-serif',
  				'system-ui',
  				'sans-serif'
  			],
  			code: [
  				'JetBrains Mono',
  				'ui-monospace',
  				'SFMono-Regular',
  				'monospace'
  			]
  		},
  		fontSize: {
  			md: '1rem'
  		},
  		colors: {
  			background: 'rgba(var(--background), <alpha-value>)',
  			foreground: 'rgba(var(--foreground), <alpha-value>)',
  			'semantic-foreground': 'rgba(var(--semantic-foreground), <alpha-value>)',
  			primary: {
  				DEFAULT: 'rgba(var(--primary), <alpha-value>)',
  				foreground: 'rgba(var(--semantic-foreground), <alpha-value>)'
  			},
  			secondary: {
  				DEFAULT: 'rgba(var(--secondary), <alpha-value>)',
  				foreground: 'rgba(var(--semantic-foreground), <alpha-value>)'
  			},
  			muted: {
  				DEFAULT: 'rgba(var(--muted), <alpha-value>)',
  				foreground: 'rgba(var(--muted-foreground), <alpha-value>)'
  			},
  			accent: {
  				DEFAULT: 'rgba(var(--accent), <alpha-value>)',
  				foreground: 'rgba(var(--accent-foreground), <alpha-value>)'
  			},
  			success: {
  				DEFAULT: 'rgba(var(--success), <alpha-value>)',
  				foreground: 'rgba(var(--semantic-foreground), <alpha-value>)'
  			},
  			warning: {
  				DEFAULT: 'rgba(var(--warning), <alpha-value>)',
  				foreground: 'rgba(var(--semantic-foreground), <alpha-value>)'
  			},
  			destructive: {
  				DEFAULT: 'rgba(var(--destructive), <alpha-value>)',
  				foreground: 'rgba(var(--semantic-foreground), <alpha-value>)'
  			},
  			card: {
  				DEFAULT: 'rgba(var(--card), <alpha-value>)',
  				foreground: 'rgba(var(--card-foreground), <alpha-value>)'
  			},
  			'card-nested': {
  				DEFAULT: 'rgba(var(--card-nested), <alpha-value>)',
  				foreground: 'rgba(var(--card-foreground), <alpha-value>)'
  			},
  			popover: {
  				DEFAULT: 'rgba(var(--popover), <alpha-value>)',
  				foreground: 'rgba(var(--popover-foreground), <alpha-value>)'
  			},
  			project: 'rgba(var(--project-accent), <alpha-value>)',
  			rosewater: 'rgba(var(--rosewater), <alpha-value>)',
  			flamingo: 'rgba(var(--flamingo), <alpha-value>)',
  			pink: 'rgba(var(--pink), <alpha-value>)',
  			mauve: 'rgba(var(--mauve), <alpha-value>)',
  			red: 'rgba(var(--red), <alpha-value>)',
  			maroon: 'rgba(var(--maroon), <alpha-value>)',
  			peach: 'rgba(var(--peach), <alpha-value>)',
  			yellow: 'rgba(var(--yellow), <alpha-value>)',
  			green: 'rgba(var(--green), <alpha-value>)',
  			teal: 'rgba(var(--teal), <alpha-value>)',
  			sky: 'rgba(var(--sky), <alpha-value>)',
  			sapphire: 'rgba(var(--sapphire), <alpha-value>)',
  			blue: 'rgba(var(--blue), <alpha-value>)',
  			lavender: 'rgba(var(--lavender), <alpha-value>)',
  			crust: 'rgba(var(--crust), <alpha-value>)',
  			mantle: 'rgba(var(--mantle), <alpha-value>)',
  			'surface-0': 'rgba(var(--surface-0), <alpha-value>)',
  			'surface-1': 'rgba(var(--surface-1), <alpha-value>)',
  			'surface-2': 'rgba(var(--surface-2), <alpha-value>)',
  			input: 'rgba(var(--input), <alpha-value>)',
  			ring: 'rgba(var(--ring), <alpha-value>)',
  			chart: {
  				'1': 'rgba(var(--chart-1), <alpha-value>)',
  				'2': 'rgba(var(--chart-2), <alpha-value>)',
  				'3': 'rgba(var(--chart-3), <alpha-value>)',
  				'4': 'rgba(var(--chart-4), <alpha-value>)',
  				'5': 'rgba(var(--chart-5), <alpha-value>)'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		transitionDuration: {
  			DEFAULT: '200ms'
  		}
  	}
  },
  plugins: [
    require("@catppuccin/tailwindcss")({
      defaultFlavour: "latte",
    }),
    require("tailwindcss-animate"),
  ],
};
