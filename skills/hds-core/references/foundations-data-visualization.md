<!-- Source: ./stories/foundations/DataVisualization.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/foundations-data-visualization--docs -->
# Data Visualization

Guidance for creating charts and data visualizations that are consistent with HDS and accessible to all users. For the recommended color palettes, see [Data Visualization Palettes](./foundations-data-visualization-palettes.md).

HDS data visualizations use the same foundations as the rest of the design system: [Typography](./foundations-typography.md), [Color](./foundations-color.md), [Icons](./foundations-icons.md), and [Spacing](./foundations-spacing.md): with additional guidance specific to charts.

<figure style={{ margin: '1.5rem 0' }}>
  <img src="dataviz-intro-chart-examples.png" alt="Examples of common HDS data visualizations: line graph, pie chart, bar graph, and volumetric chart" style={{ width: '100%', maxWidth: '720px', display: 'block' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

## Chart anatomy

Every data visualization should include:

- **Title**: a "takeaway title" that communicates the main insight, not just a description of the data. Use Inter Bold.
- **Subtitle**: additional context in Inter Regular at a smaller size
- **Axis labels**: always label both axes, even when the data makes units obvious. "Years (2004–2021)" is more useful than "x."
- **Legend**: clearly identify what each color or shape represents. Use actual words, not variable names. Position legends below the chart on desktop, above on mobile.
- **Description or citation**: recommended for additional clarity. Can be part of the surrounding article if immediately adjacent.

Optional elements:

- **Data controls and filters**: dropdowns, tabs, or filter panels for switching datasets or adjusting what's displayed. Provide a download/export option when possible.
- **Tooltips**: useful for dense data. Show precise values on hover without cluttering the chart. For multiple datasets, tooltips can show all values at that data point.

<figure style={{ margin: '1.5rem 0' }}>
  <img src="dataviz-chart-anatomy.png" alt="Annotated chart diagram showing the UI shell elements: title, subtitle, data controls, tabs, axis labels, data points, zoom controls, legend, and description" style={{ width: '100%', maxWidth: '720px', display: 'block' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

## Choosing the right chart type

### Bar charts

Best for comparing values across categories. Preferred over pie/donut charts for simple comparisons because they are easier to read accurately.

- Use consistent bar spacing: roughly 50% of bar width
- For contiguous shapes (like stacked bars), add a 1px divider in the background color between segments
- Horizontal bars work well when category labels are long

### Line charts

Best for showing change over time with continuous data.

- Limit to 4–5 lines before the chart becomes hard to read
- Use distinct colors with varying value (lightness), not just hue: see the accessibility section below

### Area charts

Similar to line charts but filled. Best for showing volume or cumulative totals over time.

- Use transparency or stacking to avoid occluding data
- Consider a line chart instead when precise values matter more than volume

### Scatter plots

Best for showing relationships between two variables.

- Crosshairs can help users locate specific points and identify relationships between aligned values
- Consider adding trend lines when the relationship is the main insight

### Donut charts

Use sparingly. Bar charts are almost always easier to read. Donut charts can work for showing a few proportions of a whole (e.g., 3–5 categories) when exact comparison isn't the goal.

- Don't use for more than 5–6 categories
- Always include value labels: angles are hard to judge accurately

> **Differs from Figma:** The HDS Figma spec includes additional chart types (pyramid, bubble, gauge). This guidance covers the most common types. Refer to the Figma library for the full set.

## Color usage in charts

### Categorical palettes

<figure style={{ float: 'right', margin: '0 0 1rem 1.5rem', maxWidth: '320px' }}>
  <img src="dataviz-color-categories.png" alt="Chart examples showing categorical color usage: colors vary in both hue and value for maximum distinction between data series" style={{ width: '100%' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

When data categories need distinct colors, use colors that vary in both **hue and value** (lightness). Varying hue alone doesn't provide enough contrast: alternating lighter and darker colors creates more accessible palettes for all users, including those with color vision deficiency.

HDS provides categorical colors as CSS custom properties (`--hds-dataviz-color-cat-1` through `--hds-dataviz-color-cat-12`) that automatically adapt to light and dark backgrounds. See [Data Visualization Palettes](./foundations-data-visualization-palettes.md) for the full set of recommended categorical and sequential palettes with usage instructions.

<div style={{ clear: 'both' }} />

### Sequential palettes

<figure style={{ float: 'right', margin: '0 0 1rem 1.5rem', maxWidth: '320px' }}>
  <img src="dataviz-color-quantity.png" alt="Heatmap example showing a sequential color palette representing data values from light to dark" style={{ width: '100%' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

When color represents a value or range (e.g., temperature, density), use a single-hue sequential palette that progresses from light to dark.

<div style={{ clear: 'both' }} />

### Semantic color

<figure style={{ float: 'right', margin: '0 0 1rem 1.5rem', maxWidth: '320px' }}>
  <img src="dataviz-color-meaning.png" alt="Chart example showing semantic color usage: red for negative values, green for positive values, warm and cool tones for temperature changes" style={{ width: '100%' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

In some cases, data categories have strong associations with a specific color (countries, companies, or even planets, such as e.g., Mars is red, Earth is blue). These associations can make visualizations more intuitive.

Colors can also carry inherent meaning: green for positivity, red for negativity, warm and cool tones for temperature. Use these carefully and always provide a non-color alternative.

<div style={{ clear: 'both' }} />

### Highlight color

Multiple colors are not always necessary. A single highlight color can effectively emphasize a specific data point against a neutral baseline.

### Don'ts

- **Don't use color alone to convey meaning.** Always pair color with labels, icons, or patterns.
- **Don't use only hue variation** for categorical palettes: include value (lightness) variation for color-blind accessibility.

## Typography in charts

<figure style={{ margin: '1.5rem 0' }}>
  <img src="dataviz-typography-hierarchy.png" alt="Do: maintain a clear hierarchy for titles, labels, captions, and other text. Don't: mix and match type styles in ways that confuse the hierarchy." style={{ width: '100%', maxWidth: '720px', display: 'block' }} />
  <figcaption style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--hds-color-carbon-60)', marginTop: '0.5rem' }}>Visual reference from HDS Figma: implementation may differ.</figcaption>
</figure>

| Element       | Font  | Weight  | Notes                                                |
| ------------- | ----- | ------- | ---------------------------------------------------- |
| Chart title   | Inter | Bold    | Takeaway title: communicates the insight             |
| Subtitle      | Inter | Regular | Smaller size than title                              |
| Axis labels   | Inter | Regular | Descriptive, accessible through assistive technology |
| Data labels   | Inter | Regular | Use when values need to be precise                   |
| Legend labels | Inter | Regular | Match structure and order of visual elements         |

Refer to [Typography](./foundations-typography.md) for the full HDS type scale.

## Interactions

### Tooltips

Tooltips reveal detailed information on hover. They can show single or multiple dataset values at a data point. Ensure tooltip content is also available to keyboard and screen reader users.

### Crosshairs

Crosshairs help locate specific points and identify relationships between values aligned on the same axis. Useful in scatter plots and line charts.

### Zoom and pan

- **Desktop:** Click and drag to zoom; provide a reset button to return to the original view
- **Mobile:** Pinch to zoom, single-finger swipe to pan

### Filters

Clicking a filter icon should open a filter panel (modal) for granular data control. Active filter selections should be displayed as chips below the chart title.

### Downloads and exports

Provide a download icon that opens a menu with available export options.

## Sizing and responsiveness

Charts should be responsive across screen sizes, following the same rules as the rest of HDS. When creating a chart, start with the default sizing option. If the chart requires a different aspect ratio, maintain a minimum size that keeps labels and data points readable.

## Motion

Motion can reinforce actions on interactive visualizations and help users understand data changes.

Charts use the same tokens as the rest of the system — there is no separate motion scale for data. See [Motion](./foundations-motion.md) for the curves, the speeds, and the reduced-motion behavior you get for free.

- Data appearing runs at Medium (1000ms) on the Default curve, staggered so a viewer can follow the sequence
- A chart already on screen responding to a filter or selection runs at Fast (500ms) on the Default curve — that is feedback, not an entrance
- Motion should be efficient and informative, not decorative
- Nothing should flash more than three times per second
- Use loaders (centered in the chart footprint) when visualizations require loading time. Prefer determinate loaders when technically possible.
- Allow users to interact with content at their own pace

## Iconography

Use HDS icons consistently for common interactive actions like download, share, and filter. See [Icons](./foundations-icons.md) for available icons.

Icons can also be used within data to categorize or reinforce meaning implied by color.

- ✅ Use consistent HDS icons for common actions
- ✅ Use icons to reinforce the meaning of chart colors
- ❌ Don't use custom icons for common actions
- ❌ Don't use color alone to convey meaning

## Accessibility

Accessible data visualizations should provide:

- **Text descriptions and summaries** for every chart
- **A properly coded data table** with the underlying data, available as an alternative to the visual chart
- **Keyboard navigation** for interactive charts
- **Descriptive axis labels** accessible through assistive technology
- **Sufficient color contrast**: vary both hue and value, not just hue
- **No reliance on color alone**: pair color with labels, icons, or patterns

### White space

Generous white space between chart elements increases legibility for all users and is especially important for users with cognitive disabilities.

### Animation

Allow users to view and interact with content at their own pace. Nothing should flash more than three times per second (WCAG 2.3.1). Build chart animation on the HDS motion custom properties rather than writing durations by hand, so it stops for people who have asked for reduced motion — see [Motion](./foundations-motion.md).

### Testing tools

These tools can help test visualizations for color accessibility before publishing:

- [Sim Daltonism](https://apps.apple.com/app/sim-daltonism/id693112260): simulate color blindness on Mac/iOS
- [Viz Palette](https://projects.susielu.com/viz-palette): test and optimize palettes for data visualization
- [ColorBrewer](https://colorbrewer2.org): sample palettes for map-based data visualization
- [ColorBox](https://colorbox.io): create color scales with a range of hues and values
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/): check contrast ratios against backgrounds

For general accessibility guidance, see [Accessibility](./foundations-accessibility.md).

## Implementation

HDS Core does not ship chart components. Use the charting library that best fits your project (Chart.js, Highcharts, Plotly, D3, ECharts, etc.). HDS provides the design foundations to keep your charts visually consistent.

**What HDS Core provides today:**

- **Categorical color custom properties**: `--hds-dataviz-color-cat-1` through `--hds-dataviz-color-cat-12`, palette-aware (automatically switch for dark backgrounds)
- **Sequential color palettes**: hex values documented on the [Data Visualization Palettes](./foundations-data-visualization-palettes.md) page
- **Typography**: Inter, Public Sans, and DM Mono via the HDS font stack
- **Icons**: HDS icon sprite for common actions (download, share, filter)

**How to apply colors to your charts:**

```css
/* CSS / Sass: use custom properties */
.series-1 {
  fill: var(--hds-dataviz-color-cat-1);
}
.series-2 {
  fill: var(--hds-dataviz-color-cat-2);
}
```

```js
// JS charting libraries: copy hex values from the Palettes page
backgroundColor: ['#1159cd', '#ef483f', '#e8892e'];
```

See [Data Visualization Palettes](./foundations-data-visualization-palettes.md) for the complete palette reference and hex values.
