{
  "meta": {
    "app_name": "TokenWise – ChatGPT Token Optimization App",
    "app_type": "Analytics dashboard + real-time chat widget + prompt optimizer",
    "audience": ["Product teams", "Engineers", "Analysts", "Finance/Ops"],
    "success_actions": [
      "User understands token usage and cost trends at a glance",
      "User iterates prompts to reduce tokens with measurable savings",
      "User chats in real-time while seeing live token counter",
      "Clear split between Dashboard and Chat/Optimizer with quick switching"
    ]
  },

  "design_personality": {
    "attributes": ["precise", "trustworthy", "efficient", "calm", "technical"],
    "style_fusion": "Minimalist + Bento Grid Analytics + subtle Glass accents (only on secondary panels). No purple in chat surfaces."
  },

  "typography": {
    "fonts": {
      "display": "EB Garamond",
      "ui_body": "Figtree",
      "numeric_support": "Space Grotesk"
    },
    "load_instructions": "Use Google Fonts. Add to index.html <head>: <link href=\"https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500;600&family=Figtree:wght@400;500;600;700&family=Space+Grotesk:wght@500;600&display=swap\" rel=\"stylesheet\">. Then set body { font-family: Figtree, system-ui, sans-serif } and use EB Garamond for headings via 'font-ebg' utility class.",
    "utilities": {
      "classes": {
        "h1": "text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight font-ebg",
        "h2": "text-base md:text-lg font-semibold tracking-tight font-ebg",
        "h3": "text-base md:text-lg font-medium",
        "body": "text-sm md:text-base",
        "small": "text-xs text-muted-foreground"
      }
    }
  },

  "color_system": {
    "note": "Data-viz-friendly light theme with ocean blue primary, mint/teal success, and peach warning. Maintain high contrast. Avoid purple in AI/chat per rule.",
    "css_custom_properties": {
      "light": {
        "--background": "210 40% 98%",
        "--foreground": "222 47% 11%",
        "--card": "0 0% 100%",
        "--card-foreground": "222 47% 11%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "222 47% 11%",
        "--primary": "206 93% 52%",                 
        "--primary-foreground": "0 0% 100%",
        "--secondary": "210 25% 96%",
        "--secondary-foreground": "222 47% 11%",
        "--muted": "210 25% 94%",
        "--muted-foreground": "215 16% 35%",
        "--accent": "162 66% 43%",                  
        "--accent-foreground": "0 0% 100%",
        "--destructive": "8 85% 45%",
        "--destructive-foreground": "0 0% 100%",
        "--border": "210 22% 88%",
        "--input": "210 22% 88%",
        "--ring": "206 93% 52%",
        "--success": "162 66% 43%",
        "--warning": "28 100% 60%",
        "--info": "206 93% 52%",
        "--chart-1": "200 85% 50%",      
        "--chart-2": "162 50% 45%",      
        "--chart-3": "28 85% 55%",       
        "--chart-4": "222 12% 40%",      
        "--chart-5": "10 70% 55%",       
        "--radius": "0.5rem"
      },
      "dark": {
        "--background": "222 47% 7%",
        "--foreground": "0 0% 98%",
        "--card": "224 40% 10%",
        "--card-foreground": "0 0% 98%",
        "--popover": "224 40% 10%",
        "--popover-foreground": "0 0% 98%",
        "--primary": "206 90% 60%",
        "--primary-foreground": "215 30% 12%",
        "--secondary": "222 35% 14%",
        "--secondary-foreground": "0 0% 98%",
        "--muted": "222 30% 16%",
        "--muted-foreground": "218 15% 68%",
        "--accent": "162 66% 43%",
        "--accent-foreground": "0 0% 98%",
        "--destructive": "8 70% 50%",
        "--destructive-foreground": "222 47% 7%",
        "--border": "220 25% 20%",
        "--input": "220 25% 22%",
        "--ring": "206 90% 60%",
        "--success": "162 66% 43%",
        "--warning": "28 95% 55%",
        "--info": "206 90% 60%",
        "--chart-1": "200 85% 62%",
        "--chart-2": "162 55% 50%",
        "--chart-3": "28 85% 58%",
        "--chart-4": "222 20% 70%",
        "--chart-5": "10 70% 60%"
      }
    },
    "usage": {
      "primary": "CTAs, active tabs, selection, primary lines in charts",
      "accent": "Positive/savings chips, success states, sparkline area fill",
      "warning": "High-cost or threshold alerts, savings potential banners",
      "muted": "Card headers, table borders, chart gridlines"
    },
    "gradients": {
      "accent_gradient_soft": "linear-gradient(180deg, hsl(206 93% 97%) 0%, hsl(162 66% 96%) 100%)",
      "header_band": "linear-gradient(90deg, hsl(200 85% 96%) 0%, hsl(162 66% 96%) 60%, hsl(28 100% 95%) 100%)",
      "rules": "Limit any gradient to decorative bands and hero/header backgrounds under 20% of viewport; never apply to text areas or small elements per restriction."
    }
  },

  "layout": {
    "navigation": "Top app bar with Tabs for Dashboard | Chat | Optimizer. Secondary filters row for time range and model.",
    "patterns": [
      "Bento grid for KPI + charts on Dashboard",
      "Split-screen using ResizablePanelGroup for Chat (left messages, right live counters and recent usage)",
      "Tabbed content for Optimizer (Analyzer, History)"
    ],
    "grid": {
      "container": "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8",
      "bento": "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8",
      "cards": "rounded-lg border bg-card shadow-sm"
    },
    "responsive": {
      "mobile_first": true,
      "breakpoints_usage": "Stack KPIs vertically on mobile; charts collapse to single column; chat becomes full-screen with a floating token bar."
    }
  },

  "components_and_paths": {
    "paths": {
      "button": "./components/ui/button",
      "tabs": "./components/ui/tabs",
      "card": "./components/ui/card",
      "badge": "./components/ui/badge",
      "input": "./components/ui/input",
      "textarea": "./components/ui/textarea",
      "label": "./components/ui/label",
      "switch": "./components/ui/switch",
      "select": "./components/ui/select",
      "calendar": "./components/ui/calendar",
      "accordion": "./components/ui/accordion",
      "dialog": "./components/ui/dialog",
      "sheet": "./components/ui/sheet",
      "progress": "./components/ui/progress",
      "table": "./components/ui/table",
      "tooltip": "./components/ui/tooltip",
      "scroll_area": "./components/ui/scroll-area",
      "resizable": "./components/ui/resizable",
      "sonner": "./components/ui/sonner"
    },
    "usage_notes": [
      "Use Tabs for top-level navigation across the three modes",
      "Use Card for KPI tiles and chart wrappers; add data-testid on Card root",
      "Use Resizable for split Chat view",
      "Use Calendar + Select for time range and model filters (shadcn calendar is required)",
      "Use Table for token breakdown by model/user/project with sticky header"
    ]
  },

  "pages_blueprint": {
    "dashboard": {
      "hero_band": "Optional thin top band with header_band gradient (<=20% viewport height)",
      "kpi_tiles": [
        {"title": "Total Tokens", "metric": "1.24M", "delta": "-12% MoM", "badge": "info"},
        {"title": "Avg Tokens / Request", "metric": "832", "delta": "-8%", "badge": "success"},
        {"title": "Est. Cost This Month", "metric": "$412.90", "delta": "+3%", "badge": "warning"},
        {"title": "Savings (Optimizer)", "metric": "$126.70", "delta": "+18%", "badge": "success"}
      ],
      "charts": [
        "Usage over time (LineArea)",
        "Prompt vs Completion split (Stacked Bar)",
        "By model (Donut)",
        "Top prompts by cost (Table)"
      ]
    },
    "chat": {
      "split": "Left messages + composer; Right live token meter, per-turn cost, session summary",
      "realtime": "Typing indicator, streaming bubbles, live token counter badge"
    },
    "optimizer": {
      "panes": ["Analyzer (input + suggestions)", "Diff (original vs optimized)", "History"],
      "output": "Show estimated token savings, cost delta, and rationale chips"
    }
  },

  "micro_interactions_motion": {
    "principles": {
      "durations": {"fast": 120, "normal": 200, "slow": 320},
      "easing": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      "enter": "fade-in + slight translate-y",
      "hover": "color/border emphasis only; no transition: all"
    },
    "examples": [
      "KPI Card: on hover shadow-md -> shadow-lg and translate-y-[1px]",
      "Buttons: bg shade shift and ring visible focus",
      "Chat bubbles: stream-in with framer-motion height + opacity"
    ]
  },

  "accessibility": {
    "contrast": "All text WCAG AA or better",
    "focus": "Always visible focus ring using ring-primary",
    "reduced_motion": "Respect prefers-reduced-motion: disable streaming animation",
    "aria": "Label charts, inputs, and live regions for chat"
  },

  "testing_data_testid": {
    "rule": "All interactive and key informational elements MUST include data-testid. Use kebab-case describing role.",
    "examples": [
      "data-testid=\"nav-dashboard-tab\"",
      "data-testid=\"kpi-total-tokens-card\"",
      "data-testid=\"usage-over-time-chart\"",
      "data-testid=\"chat-send-button\"",
      "data-testid=\"optimizer-analyze-button\"",
      "data-testid=\"token-breakdown-table\"",
      "data-testid=\"date-range-calendar\""
    ]
  },

  "libraries": {
    "must_have": [
      {"name": "recharts", "install": "npm i recharts", "usage": "LineChart, AreaChart, BarChart, PieChart with custom tooltips and responsive container"},
      {"name": "framer-motion", "install": "npm i framer-motion", "usage": "subtle chat stream + card entrance animations"},
      {"name": "lucide-react", "install": "npm i lucide-react", "usage": "icons for KPIs and actions"}
    ],
    "toasts": {"path": "./components/ui/sonner", "note": "Use Sonner for success/error notifications"}
  },

  "tailwind_tokens_utilities": {
    "classes": {
      "app_shell": "min-h-screen bg-background text-foreground selection:bg-primary/10 selection:text-foreground",
      "header": "sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b",
      "kpi_card": "rounded-lg border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200",
      "chart_card": "rounded-lg border bg-card p-4 sm:p-6 shadow-sm",
      "glass_card": "bg-white/70 dark:bg-white/5 backdrop-blur border border-white/40 shadow-sm"
    }
  },

  "examples_js_scaffolds": {
    "dashboard_page": """export default function DashboardPage() {
  return (
    <div className=\"min-h-screen\" data-testid=\"dashboard-page\">{
      /* Filters */}
      <div className=\"flex flex-wrap items-center gap-3 py-4\" data-testid=\"filters-row\">{
        /* Calendar + Select components go here */}
      </div>
      {/* KPI Grid */}
      <div className=\"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8\">
        {[1,2,3,4].map(i => (
          <div key={i} className=\"rounded-lg border bg-card p-4 shadow-sm\" data-testid={\`kpi-card-${i}\`}>
            <div className=\"text-sm text-muted-foreground\">Metric {i}</div>
            <div className=\"mt-2 text-2xl font-semibold\">123</div>
          </div>
        ))}
      </div>
      {/* Charts */}
      <section className=\"mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6\">
        <div className=\"lg:col-span-8\" data-testid=\"usage-over-time-chart\">{/* Recharts LineArea */}</div>
        <div className=\"lg:col-span-4\" data-testid=\"model-donut-chart\">{/* Recharts Pie */}</div>
      </section>
    </div>
  );
}
""",

    "recharts_line_area": """import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const UsageAreaChart = ({ data }) => (
  <div className=\"rounded-lg border bg-card p-4 shadow-sm\" data-testid=\"usage-over-time-chart\">
    <ResponsiveContainer width=\"100%\" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id=\"fillPrimary\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"> 
            <stop offset=\"0%\" stopColor=\"hsl(var(--primary))\" stopOpacity={0.35} />
            <stop offset=\"100%\" stopColor=\"hsl(var(--primary))\" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke=\"hsl(var(--muted-foreground)/0.15)\" vertical={false} />
        <XAxis dataKey=\"date\" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
        <Area dataKey=\"tokens\" stroke=\"hsl(var(--primary))\" fill=\"url(#fillPrimary)\" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);
""",

    "chat_split_view": """import { useState } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { ScrollArea } from './components/ui/scroll-area';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './components/ui/resizable';
import { motion } from 'framer-motion';

export const ChatWidget = () => {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState('');

  const send = () => {
    if (!value.trim()) return;
    setMessages(m => [...m, { role: 'user', content: value }]);
    setValue('');
  };

  return (
    <ResizablePanelGroup direction=\"horizontal\" className=\"h-[70vh]\" data-testid=\"chat-split-view\"> 
      <ResizablePanel defaultSize={65} className=\"flex flex-col border rounded-lg bg-card\">
        <ScrollArea className=\"flex-1 p-4\" data-testid=\"chat-scroll\">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={m.role === 'user' ? 'ml-auto max-w-[75%] rounded-lg bg-primary text-primary-foreground px-3 py-2 mb-2' : 'mr-auto max-w-[75%] rounded-lg bg-secondary px-3 py-2 mb-2'}
              data-testid={\`chat-message-${i}\"}
            >{m.content}</motion.div>
          ))}
        </ScrollArea>
        <div className=\"flex gap-2 p-2 border-t\">
          <Input value={value} onChange={e => setValue(e.target.value)} placeholder=\"Type your message...\" data-testid=\"chat-input\" />
          <Button onClick={send} data-testid=\"chat-send-button\">Send</Button>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={35} className=\"p-4 space-y-4 bg-card rounded-lg border\" data-testid=\"token-sidebar\">{
        /* Live token meter */}
        <div>
          <div className=\"text-sm text-muted-foreground\">Tokens this turn</div>
          <div className=\"text-3xl font-semibold\">857</div>
        </div>
        <div>
          <div className=\"text-sm text-muted-foreground\">Est. cost</div>
          <div className=\"text-xl font-medium\">$0.0017</div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};
""",

    "prompt_optimizer": """import { useState } from 'react';
import { Textarea } from './components/ui/textarea';
import { Button } from './components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './components/ui/accordion';
import { Badge } from './components/ui/badge';

export const PromptOptimizer = () => {
  const [src, setSrc] = useState('');
  const [result, setResult] = useState(null);

  const analyze = async () => {
    // call backend
    setResult({ optimized: src.trim(), savings: 18, notes: ['Remove redundant qualifiers', 'Prefer JSON schema response format', 'Use system role for invariant context'] });
  };

  return (
    <div className=\"space-y-4\" data-testid=\"prompt-optimizer\"> 
      <Textarea value={src} onChange={e => setSrc(e.target.value)} minRows={6} placeholder=\"Paste your prompt...\" data-testid=\"prompt-input\" />
      <Button onClick={analyze} data-testid=\"optimizer-analyze-button\">Analyze & Suggest</Button>
      {result && (
        <div className=\"rounded-lg border p-4 bg-card\" data-testid=\"optimizer-result\"> 
          <div className=\"flex items-center gap-2\">
            <Badge variant=\"secondary\">Estimated Savings</Badge>
            <span className=\"text-lg font-semibold text-[hsl(var(--success))]\">{result.savings}%</span>
          </div>
          <Accordion type=\"single\" collapsible className=\"mt-3\">
            <AccordionItem value=\"notes\">
              <AccordionTrigger>Optimization Notes</AccordionTrigger>
              <AccordionContent>
                <ul className=\"list-disc pl-5 space-y-1\">
                  {result.notes.map((n, i) => (<li key={i}>{n}</li>))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      )}
    </div>
  );
};
"""
  },

  "data_viz_guidelines": {
    "charts": [
      "Default to Recharts Area/Line for time-series; use Pie (donut) for distribution; Stacked Bars for prompt vs completion",
      "Use chart-* tokens for consistent palette; gridlines muted; tooltips themed with card colors",
      "Always label axes; include data-testid on chart containers"
    ],
    "empty_states": [
      "Use Skeleton components while loading",
      "Empty: show icon + 'No data for selected range' + CTA to adjust filters"
    ]
  },

  "icons": {
    "library": "lucide-react",
    "examples": ["Sparkles", "BrainCircuit", "Wallet", "ChartLine"],
    "usage": "Never use emoji icons."
  },

  "image_urls": [
    {
      "category": "dashboard_ambient",
      "description": "Soft abstract data viz backdrop for marketing or header band (desktop only, decorative).",
      "url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "decorative_dots",
      "description": "Optional dotted texture for hero band masks; keep opacity under 8%.",
      "url": "https://images.unsplash.com/photo-1581508525333-7fe144feedf2?crop=entropy&cs=srgb&fm=jpg&q=85"
    },
    {
      "category": "alt_dashboard_scene",
      "description": "Alternate abstract dashboard image for empty state illustration.",
      "url": "https://images.pexels.com/photos/17483848/pexels-photo-17483848.png"
    }
  ],

  "component_path": [
    "./components/ui/button",
    "./components/ui/card",
    "./components/ui/tabs",
    "./components/ui/badge",
    "./components/ui/select",
    "./components/ui/calendar",
    "./components/ui/accordion",
    "./components/ui/table",
    "./components/ui/scroll-area",
    "./components/ui/resizable",
    "./components/ui/sonner",
    "./components/ui/tooltip"
  ],

  "instructions_to_main_agent": [
    "Update /app/frontend/src/index.css :root and .dark tokens per color_system.css_custom_properties. Keep existing structure.",
    "Create a top-level App navigation using Tabs (Dashboard, Chat, Optimizer). Each tab panel is a page section with its own data-testid.",
    "Build Dashboard with: filter row (Select + Calendar), KPI bento grid, and three chart cards using Recharts. Include data-testid on each KPI card and chart.",
    "Implement Chat split view with Resizable panels. Left: ScrollArea for messages + composer Input and Button. Right: token/cost meters and session stats.",
    "Implement Optimizer with Textarea input, Analyze button, results Card with Accordion notes and a visible savings Badge.",
    "Add Sonner Toaster globally and use toasts for success/error in actions (send, analyze).",
    "All buttons, links, inputs, menus, charts, and critical text must include data-testid using kebab-case describing role.",
    "Micro-animations: use framer-motion for entrance and chat-stream only. Never set transition: all; use Tailwind utilities for specific transitions.",
    "Ensure mobile-first: Tabs collapse into horizontal scroll if needed; Dashboard grid stacks; Chat becomes single column with token bar above composer.",
    "Icons from lucide-react only. No emoji icons.",
    "If any gradient band is used, keep height under 20% viewport and never apply gradients to content blocks per restriction.",
    "If date selection is needed, use shadcn Calendar component only."
  ],

  "web_references": {
    "inspirations": [
      {"title": "OpenAI usage dashboard patterns", "url": "https://platform.openai.com/usage"},
      {"title": "Bento analytics layout", "url": "https://uxdesign.cc/design-thoughtful-dashboards-for-b2b-saas-ff484385960d"},
      {"title": "Recharts overview", "url": "https://recharts.org/en-US/"}
    ]
  },

  "enforcement_notes": [
    "Do not center align the entire app container. Respect reading flow.",
    "No universal transitions. Target hover/focus/opacity/transform individually.",
    "No purple in AI/chat surfaces. Prefer ocean blue, mint, peach.",
    "Gradients never exceed 20% viewport and never on text-heavy areas."
  ]
}


<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
