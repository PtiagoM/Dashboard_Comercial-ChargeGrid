# SEMS+ Screen And Icon Inventory

This file summarizes every captured screen and the icon/function pattern observed in it.

## Global Shell

Navigation rail:

- GoodWe/SEMS+ brand mark at top.
- Dashboard icon: active state is red with circular dark highlight.
- Plant/station icon: house/station outline.
- Device icon: connected-device outline.
- Alarm icon: siren/alert outline.
- Report icon: document outline.
- Analysis icon: pie/curve chart outline.
- Service icon: heart/service outline.
- Backstage/layers icon near bottom.

Top utilities:

- Solar Insight badge with small illustrated badge.
- Search icon.
- Alarm/bell icon.
- Message/chat icon.
- Language/globe-like icon.
- User avatar.

Floating:

- AI assistant orb at bottom-right.

## Dashboard

Screenshot: `screenshots/dashboard.png`

Main patterns:

- Map background with dark geographical styling.
- Red station count marker.
- Large summary card over map.
- Stacked KPI rows with illustration + metric.
- Lower dashboard grid with chart cards.

Icons/visuals:

- Station/map pin illustration.
- PV capacity solar panel illustration.
- Storage/battery-building illustration.
- Power gauge icon.
- Alarm monitor icon.
- Leaf/environment icon.
- Revenue/coin icon.
- Curve/line monitor icon.
- AI assistant orb.

## Plant List

Screenshot: `screenshots/plants.png`

Main patterns:

- Page title above a large dark surface.
- Filter toolbar with funnel button, search fields, location field, email field, search and refresh icon buttons.
- Red primary "New plant" button.
- Status tab bar with counts.
- Data table with thumbnail plant images.
- Row action icons: favorite/star, more menu and operation/settings.
- Pagination bottom-right.

Icons/visuals:

- Funnel.
- Search.
- Refresh.
- Plus.
- Status dots/check/warning/offline/fault/construction.
- Star.
- Ellipsis.
- Gear/settings.
- Plant thumbnails.

## Device List

Screenshot: `screenshots/devices.png`

Main patterns:

- Device-type tabs at top: inverter, dongle, EV charger, third-party inverter.
- Filter area.
- Status tabs with counts.
- Wide dark data table.
- Device row includes plant/device relation and operational values.

Icons/visuals:

- Device/inverter icon semantic.
- Search/filter controls.
- Status indicators.
- Operation actions.

## Alarm Center

Screenshot: `screenshots/alarms.png`

Main patterns:

- Filter toolbar.
- Layout selector.
- Occurrence time picker.
- Alarm status tabs.
- Wide table schema.
- Empty state when current filtered result has no visible rows.

Icons/visuals:

- Alarm/siren.
- Calendar/time.
- Filter.
- Status markers for occurring/resolved.
- Empty data state.

## Report Center

Screenshot: `screenshots/reports-by-icon.png`

Main patterns:

- Large dark content surface.
- Two centered report category cards.
- Subscription toggle in top-right.
- Settings icon button.
- "My reports" button.
- Report cards combine an illustration, centered title and red-dot bullet list.

Icons/visuals:

- Document/report illustration.
- Chart/report illustration.
- Toggle.
- Settings.
- Red bullet dots.

Report card content:

- Plant report: generation/revenue report; multi-plant comparison report.
- Inverter report: inverter operation data report; multi-device comparison report.

## Analysis Tools

Screenshot: `screenshots/analysis-by-icon.png`

Observed navigation labels:

- IV diagnosis.
- Data comparison.
- Battery consistency.

Notes:

- The automated route remained within report center while the analysis submenu labels appeared. Treat analysis as a sidebar group or cross-linked analytics module.

Suggested ChargeGrid adaptation:

- Use a tools landing page with compact cards for diagnostics, comparisons and battery consistency.
- Use `LineChart`, `ChartNoAxesCombined`, `BatteryCharging` and `Activity` style icons.

## Service Center

Screenshot: `screenshots/service-by-icon.png`

Main patterns:

- Content-hub layout rather than pure table view.
- Carousel/numbered banner.
- Announcements list with dates and "More" action.
- GoodWe news list.
- Technical support/contact sections.
- Warranty/product support panels.

Icons/visuals:

- Service/heart/lifebuoy.
- Announcement/news.
- Contact/support.
- Warranty/card.
- Carousel indicators.

## Flow Checkpoints

Screenshots:

- `flow-plants-list.png`
- `flow-plant-detail-attempt.png`
- `flow-devices-list.png`
- `flow-device-detail-attempt.png`
- `flow-alarms-list.png`
- `flow-alarm-detail-attempt.png`
- `flow-reports-list.png`
- `flow-report-card-attempt.png`

Findings:

- Plant/device/alarm rows did not navigate on the clicked coordinates during capture, but their list/table states were stable and readable.
- Alarm center returned "No data" for visible rows under the current filter while count tabs showed historical resolved alarms.
- Report card click did not visibly navigate in the captured attempt, likely requiring a precise nested report option or subscription state.

## Recommended Lucide Mapping

Use these in ChargeGrid instead of SEMS+ PNG files:

| SEMS+ function | Lucide icon |
| --- | --- |
| Dashboard | Gauge |
| Plants/stations | MapPinned |
| Devices | Cable |
| Alarms | Siren |
| Reports | FileText |
| Analysis | ChartNoAxesCombined |
| Service | LifeBuoy |
| Backstage/layers | Layers |
| Search | Search |
| Refresh | RefreshCcw |
| New/create | Plus |
| Filter | Funnel |
| Favorite | Star |
| More menu | Ellipsis |
| Settings | Settings |
| Success status | CircleCheck |
| Waiting status | Clock |
| Offline status | CircleOff |
| Fault status | TriangleAlert |
| Construction/info status | CircleEllipsis |
| Power | Gauge |
| Revenue | Coins |
| Environment | Leaf |
| Energy curve | LineChart |
| Support/contact | Headphones |
