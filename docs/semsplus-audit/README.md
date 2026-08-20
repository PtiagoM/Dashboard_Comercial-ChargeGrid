# SEMS+ Design System Audit

Audit source: SEMS+ authenticated web app, captured on 2026-08-19.

This folder contains a design-system extraction for adapting the SEMS+ product language to the ChargeGrid dashboard. It documents visual identity, layout, components, icon semantics, and user flows observed through rendered screens and screenshots. It does not copy GoodWe source code or proprietary icon assets.

## Captured Screens

Screenshots are in `docs/semsplus-audit/screenshots/`.

- `dashboard.png`: main dashboard with map, KPI summary, power/alarm/revenue/environment panels.
- `plants.png`: plant list with filters, status tabs, thumbnail rows, table columns, row actions.
- `devices.png`: device list with device-type tabs, filters, status chips and data columns.
- `alarms.png`: alarm center with filters, status tabs, table schema and empty state.
- `reports-by-icon.png`: report center with two report cards and subscription toggle.
- `service-by-icon.png`: service center with carousel/news/support/product panels.
- `flow-*.png`: flow attempts and list/detail interaction checkpoints.

Raw DOM/screen extracts:

- `raw-screens.json`
- `raw-positional-screens.json`
- `raw-flows.json`

Some raw text has mojibake from the PowerShell capture pipeline; screenshots and the normalized documentation below are the source of truth.

## Visual Identity

The SEMS+ interface is a dark operational dashboard with a premium energy/SaaS tone. The strongest signals are:

- Deep black shell with soft charcoal panels.
- GoodWe red as the primary brand/action color and selected navigation state.
- White numeric/data foreground with muted gray supporting labels.
- Rounded but compact controls, mostly 8-16px radius, with fully round nav buttons.
- Glass/frosted cards using low-contrast borders, shadow, and inner glow.
- Poppins as the main typeface, backed by system UI and CJK-safe fallbacks.
- Visual density is high: data tables, filters and status tabs are close together but separated by contrast and spacing.
- Most screens avoid white surfaces entirely; the app reads as a dark command center.

## Core Tokens

Use `semsplus-tokens.css` as a portable token file. Main values observed:

- Background: `#0d0d0f`
- Sidebar: `#1f2123`
- Panel/card: `#202224`, `#2c2d30`, `#343538`
- Table/header surface: `#3a3a3c`
- Primary text: `#ffffff`
- Secondary text: `rgba(245, 246, 248, .6)`
- Muted text: `rgba(245, 246, 248, .5)`
- Primary red: `#ff323a`
- Red hover/accent: `#ff5b61`
- Success green: approximate `#4ecb57`
- Warning yellow: approximate `#f6c443`
- Info blue: approximate `#2f86ff`

Typography:

- Font family: Poppins, PingFang SC, Segoe UI, Roboto, Arial, sans-serif.
- Body: 14px / 22px / 400.
- Sidebar tooltip/menu: 14px / 22px / 500-700 when active.
- Page title: 28-32px / 600-700.
- Section title: 16px / 500-700.
- Metric value: 32px / 600.
- Metric unit: 12px / 600.
- Table text: 14px / 400-600.

Elevation:

- Primary card shadow: `8px 8px 16px rgba(0,0,0,.2), inset 0 0 40px rgba(255,255,255,.2)`.
- Small selected nav shadow: `2px 2px 6px rgba(0,0,0,.1)`.
- Panel glow is subtle; contrast comes from layering more than strong borders.

Radius:

- Sidebar item: 100px.
- App cards: 12px.
- Report cards / large cards: 16px.
- Inputs: 12px.
- Buttons: 12px or pill depending context.
- Small icon buttons: 8-10px.

## Layout System

### App Shell

- Fixed left sidebar, about 64px wide.
- Sidebar has black/charcoal background and vertically stacked icon-only navigation.
- Brand mark sits at top, app name beneath in very small text.
- Main content starts around x=84px on desktop and fills the remaining viewport.
- Top utility bar floats at the upper right with Solar Insight badge, search, alarm, messages, language/status and avatar.
- AI assistant bubble is fixed in the bottom-right, about 80px square.

### Page Content

- Page title is placed above the primary surface, aligned left.
- Main surface is a full-width panel with 12px radius and dark translucent fill.
- Standard content panel starts around y=94px in list screens.
- Dashboard uses the map as a visual background and overlays KPI cards.
- List pages use a consistent pattern: title, filter row, status tabs, table, pagination.

### Responsive Notes

The captured experience is desktop-first. To adapt it:

- Keep sidebar icon-only on desktop; use bottom nav or drawer on mobile.
- Collapse filter rows into stacked controls under 768px.
- Convert wide tables to horizontal scroll or row cards on mobile.
- Preserve the red active state and status chips so navigation remains legible.

## Component Patterns

### Sidebar Navigation

Observed items:

- Dashboard
- Plant list
- Device list
- Alarm center
- Report center
- Analysis tools
- Service center
- Backstage/secondary hub

Behavior:

- Icon-only by default.
- Active item shows circular dark highlight, red icon and soft shadow.
- Hover shows tooltip label in dark rounded bubble.
- Menu item box is 48x48 inside a 64px rail.

Implementation guidance:

- Use icon buttons with tooltips.
- Keep hit area at least 44x44.
- Use red only for active/critical states, not for every icon.

### Dashboard KPI Cards

Patterns:

- Large frosted card over map.
- Icon/illustration left, metric value and label right.
- Metrics are grouped vertically with generous whitespace.
- Values use white 32px/600, units 12px/600.
- Labels use muted text around 14px.

Observed dashboard cards:

- Station number.
- PV capacity.
- Storage capacity.
- Power chart.
- Alarm summary.
- Environmental contributions.
- Economy/revenue summary.
- Energy monitoring chart.

### Filters

List filters use:

- Button-style "Filter" control with funnel icon.
- Search inputs with dark fill and muted placeholder.
- Location/email/search fields in a single row.
- Search button as square icon button.
- Refresh button as square icon button.
- Primary create action as red button: "New plant".

Style:

- Input bg: `#3a3a3c` or equivalent.
- Height around 36-40px.
- Radius 12px.
- Placeholder muted gray.
- Buttons are compact and icon-led.

### Status Tabs and Chips

Plant statuses:

- All.
- Created this month.
- In operation: green.
- Waiting: yellow.
- Offline: muted gray.
- Fault: red.
- In construction: blue.

Device statuses:

- All.
- In operation.
- Fault.
- Standby.
- Offline.

Alarm statuses:

- All.
- Occurring.
- Resolved.

Use chips with small leading icons/dots, count in parentheses, and consistent semantic colors.

### Tables

Tables are dark, compact and data-heavy.

Plant columns:

- Plant information.
- Plant status.
- Today's generation.
- Total generation.
- Specific yield.
- Operation.

Device columns:

- Device name.
- Device SN.
- Device status.
- Device type.
- Active power.
- Daily charge.
- Daily discharge.
- Daily generation.
- Total generation.
- Remark.
- Distributor/installer.
- Operation.

Alarm columns:

- Alarm name.
- Device name.
- Status.
- Alarm level.
- Alarm time.
- Plant name.
- Device/component SN.
- Alarm type.
- Duration.
- Recovery time.
- Confirmation status.
- Operation.

Style:

- Header row bg `#3a3a3c`.
- Body row bg near `#1f2123`.
- Row separators low contrast.
- Text white for key fields, muted for labels/details.
- Row action icons use outline style: star, more/options, settings.
- Pagination is bottom-right; active page uses red border.

### Report Cards

Report center uses two large centered cards:

- Plant report.
- Inverter report.

Each card:

- Has a top 3D illustration.
- Title centered.
- Bullet list with red dots.
- Dark gradient/glass background.
- Large 16px radius.
- Equal width and height with generous internal spacing.

Top-right controls:

- Subscription toggle with amber/brown background.
- Settings icon button.
- "My reports" button.

### Service Center

Service center is more content-hub oriented:

- Carousel/banner area with numbered slides.
- Announcement list with "more" link.
- GoodWe news list.
- Technical support/contact area.
- Warranty/product support entry points.

Visual language remains dark but uses more content cards and imagery than data screens.

## Flow Map

### Login To Dashboard

1. User chooses regional server/language.
2. Enters email and password.
3. Accepts service agreement/cookies if prompted.
4. Lands at `#/` dashboard.
5. Dashboard refresh timestamp is visible near title.

### Dashboard Flow

1. User scans plant count, PV/storage capacity, power, alarms, revenue and energy monitoring.
2. Map marker shows aggregated station count.
3. User can refresh data from title row.
4. User can click station summary/dropdown to move into station context.

### Plant List Flow

1. Open plant list from sidebar.
2. Use filter row by plant/device name, address and email.
3. Switch status tabs.
4. Scan plant rows with image, name, address, capacity and status.
5. Use row actions: favorite/star, more menu, settings/operation.
6. Use pagination and page size selector.

### Device List Flow

1. Open device list.
2. Pick device type tab: inverter, dongle, EV charger, third-party inverter.
3. Filter/search device list.
4. Switch status tabs.
5. Review power/energy table and row operations.

### Alarm Center Flow

1. Open alarm center.
2. Filter by occurrence time and layout.
3. Switch between all, occurring and resolved.
4. Scan alarm table.
5. Empty state uses "No data" when current filter has no visible rows.

### Report Center Flow

1. Open report center.
2. Toggle subscription status.
3. Open "My reports".
4. Choose plant reports or inverter reports.
5. Each category exposes two report types.

### Analysis Tools Flow

The sidebar exposes analysis tools, and the visible submenu/list names include:

- IV diagnosis.
- Data comparison.
- Battery consistency.

The route did not fully change during automated capture, likely because the report/analysis sidebar group stayed expanded. Treat this as a submenu workflow rather than a standalone top-level page.

### Service Center Flow

1. Open service center.
2. Browse announcements/news carousel.
3. Open more announcements or news.
4. Access technical support/contact and warranty areas.

## Icon Semantics

Do not reuse downloaded SEMS+ PNG assets directly. For ChargeGrid, map them to a clean icon library such as Lucide:

- Dashboard: `Gauge`.
- Plants/stations: `HousePlug` or `MapPinned`.
- Devices: `ServerCog` or `Cable`.
- Alarms: `Siren` or `BellRing`.
- Reports: `FileText`.
- Analysis: `PieChart` or `LineChart`.
- Service: `HeartHandshake` or `LifeBuoy`.
- Backstage/layers: `Layers`.
- Search: `Search`.
- Refresh: `RefreshCcw`.
- New item: `Plus`.
- Filter: `Funnel`.
- Favorite: `Star`.
- More/actions: `Ellipsis`.
- Settings: `Settings`.
- Status success: `CircleCheck`.
- Status waiting: `Clock`.
- Status fault: `TriangleAlert`.
- Status construction/info: `CircleEllipsis`.
- Revenue: `Coins`.
- Power: `Gauge`.
- Environmental impact: `Leaf`.
- Energy monitor: `ChartNoAxesCombined`.

Observed proprietary asset examples are present in raw JSON as file names like `icon_dashboard_over`, `icon_station_dark`, `icon_device_dark`, `icon_alarm_dark`, `icon_reports_dark`, `icon_analysis_dark`, `icon_services_dark`, `icon_power_dark`, and report-card illustrations. Use these only as semantic references.

## Application Guidance For ChargeGrid

To adapt this into ChargeGrid without copying SEMS+:

- Keep ChargeGrid brand naming, data model and content.
- Use the token file as a visual baseline, then tune red/green/blue to ChargeGrid's own palette.
- Use Lucide icons rather than GoodWe PNGs.
- Build reusable components: `AppShell`, `SidebarRail`, `PageSurface`, `FilterToolbar`, `StatusTabs`, `DataTable`, `MetricCard`, `ReportCard`, `AssistantBubble`.
- Keep card radius at 12-16px and avoid over-rounded nested cards.
- Prioritize dense operational layouts over landing-page composition.
- Preserve table ergonomics: sticky header, horizontal scroll, page size selector, row actions.

## Suggested Component Inventory

- `SidebarRail`
- `TopUtilityBar`
- `SolarInsightBadge`
- `AiAssistantBubble`
- `PageHeader`
- `PageSurface`
- `FilterToolbar`
- `SearchInput`
- `IconButton`
- `PrimaryActionButton`
- `StatusTabBar`
- `StatusChip`
- `DarkDataTable`
- `PlantInfoCell`
- `DeviceInfoCell`
- `MetricValue`
- `GlassMetricCard`
- `ReportCategoryCard`
- `ServiceNewsCard`
- `EmptyTableState`
- `PaginationControl`

## Implementation Checklist

- Import `semsplus-tokens.css` or translate the variables into the existing ChargeGrid theme.
- Replace hard-coded dark colors with token references.
- Build list pages around the SEMS+ filter/status/table rhythm.
- Use screenshots in this folder as local reference while implementing.
- Avoid direct asset reuse from SEMS+; recreate illustrations or use original ChargeGrid imagery.
