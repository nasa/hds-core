<!-- Source: ./stories/components/StepIndicator.mdx -->
<!-- Storybook: https://nasa.github.io/hds-core/?path=/docs/components-step-indicator-guidance--docs -->
# Step Indicator

A step indicator shows where a person is in a multi-step process, such as a form split across several pages. HDS step indicators use USWDS [`.usa-step-indicator`](https://designsystem.digital.gov/components/step-indicator/) markup. In HDS Figma this component is called the Stepper.

Each step is a bar. A step is upcoming, current, complete, or has an error. The step indicator is not interactive: buttons for moving between steps sit outside it.

## Variants

### Default

A bar per step with a short title and an optional caption. Use when the steps are clearly defined and different from each other.

```html
<div class="usa-step-indicator">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    <span class="usa-step-indicator__segment-caption">Name and contact details</span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Academic background</span>
    <span class="usa-step-indicator__segment-caption">School, major, and GPA</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Opportunity preferences <span class="usa-sr-only">not completed</span></span>
    <span class="usa-step-indicator__segment-caption">NASA centers and topics</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    <span class="usa-step-indicator__segment-caption">Check your answers</span>
  </li>
  </ol>
</div>
```

The current step's title is bold. Completed steps show a check icon, so completion never depends on bar color alone.

Below tablet width (640px) the default step indicator collapses to the condensed form automatically. Titles and captions are hidden visually but still read by screen readers.

> **Differs from USWDS:** `.usa-step-indicator__segment-caption` is an HDS addition with no USWDS equivalent. Place it after the label, inside the same list item.

### Condensed

Bars only, with a "Step X of Y" line beneath. Add `.usa-step-indicator--condensed` to the container. Use when space is tight, there are many steps, or the step titles are not descriptive, such as a quiz with numbered steps.

```html
<div class="usa-step-indicator usa-step-indicator--condensed">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    <span class="usa-step-indicator__segment-caption">Name and contact details</span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Academic background</span>
    <span class="usa-step-indicator__segment-caption">School, major, and GPA</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Opportunity preferences <span class="usa-sr-only">not completed</span></span>
    <span class="usa-step-indicator__segment-caption">NASA centers and topics</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    <span class="usa-step-indicator__segment-caption">Check your answers</span>
  </li>
  </ol>
  <div class="usa-step-indicator__header">
    <p class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">Step
        <span class="usa-step-indicator__current-step">2</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
    </p>
  </div>
</div>
```

The "Step X of Y" line uses the USWDS header markup, with the word "Step" visible and no heading text:

```html
<div class="usa-step-indicator__header">
  <p class="usa-step-indicator__heading">
    <span class="usa-step-indicator__heading-counter"
      >Step
      <span class="usa-step-indicator__current-step">2</span>
      <span class="usa-step-indicator__total-steps">of 4</span>
    </span>
  </p>

```

Condensed bars are a fixed width and shrink to fit when there are many steps:

```html
<div class="usa-step-indicator usa-step-indicator--condensed">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Eligibility <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Citizenship <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Transcripts</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Opportunity preferences <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">References <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Essay <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
  </li>
  </ol>
  <div class="usa-step-indicator__header">
    <p class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">Step
        <span class="usa-step-indicator__current-step">5</span>
        <span class="usa-step-indicator__total-steps">of 9</span>
      </span>
    </p>
  </div>
</div>
```

In a quiz, the question number is the only thing that changes from step to step, so the condensed form says enough:

```html
    <div class="hds-palette-dark" style="padding: 2rem;">
      <p class="hds-h5" style="margin: 0 0 1rem;">Where on Earth…? Quiz #29</p>

<div class="usa-step-indicator usa-step-indicator--condensed">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Question 1 <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Question 2 <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Question 3</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 4 <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 5 <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 6 <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 7 <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 8 <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Question 9 <span class="usa-sr-only">not completed</span></span>
  </li>
  </ol>
  <div class="usa-step-indicator__header">
    <p class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">Step
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 9</span>
      </span>
    </p>
  </div>
</div>
      <h1 class="hds-h2" style="margin-top: 2rem;">Water Titles</h1>
      <fieldset class="usa-fieldset">
        <legend class="usa-legend">Which of the following is not a placename from the waters around the Buccaneer Archipelago?</legend>

        <div class="usa-radio">
          <input class="usa-radio__input" id="quiz-answer-1" type="radio" name="quiz-answer" value="1" />
          <label class="usa-radio__label" for="quiz-answer-1">Hells Gate</label>
        </div>
        <div class="usa-radio">
          <input class="usa-radio__input" id="quiz-answer-2" type="radio" name="quiz-answer" value="2" />
          <label class="usa-radio__label" for="quiz-answer-2">Mermaid Sound</label>
        </div>
        <div class="usa-radio">
          <input class="usa-radio__input" id="quiz-answer-3" type="radio" name="quiz-answer" value="3" />
          <label class="usa-radio__label" for="quiz-answer-3">The Graveyard</label>
        </div>
        <div class="usa-radio">
          <input class="usa-radio__input" id="quiz-answer-4" type="radio" name="quiz-answer" value="4" />
          <label class="usa-radio__label" for="quiz-answer-4">The Funnel</label>
        </div>
      </fieldset>
    </div>
```

> **Differs from USWDS:** `.usa-step-indicator--condensed` is an HDS addition. Use it instead of USWDS `--no-labels`. Condensed keeps the step titles in your markup, so you do not need to add `aria-hidden` to segments.

### Error state

Add `.usa-step-indicator__segment--error` to a step whose answers need fixing. The bar turns red and an alert icon appears before the title.

```html
<div class="usa-step-indicator">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    <span class="usa-step-indicator__segment-caption">Name and contact details</span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--error">
    <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">not completed, has errors</span></span>
    <span class="usa-step-indicator__segment-caption">School, major, and GPA</span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    <span class="usa-step-indicator__segment-caption">NASA centers and topics</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    <span class="usa-step-indicator__segment-caption">Check your answers</span>
  </li>
  </ol>
</div>
```

> **Differs from USWDS:** The error state is an HDS addition. USWDS step indicators have no error state.

> **Differs from Figma:** The error red matches the red used for form errors on the same palette, so a step indicator and the form beneath it always show one red. Figma specifies the lighter and darker reds the other way round.

## When to use

- **Multi-page forms and transactions** with a known, fixed number of steps, such as an internship application or a grant submission.
- **Natural groupings:** each step is a meaningful section (Personal information, Academic background), not an arbitrary page break.
- **Three or more steps.** For long processes, prefer the condensed form.

## When to consider something else

- **Short forms:** if a form has fewer than three sections, or fits on one page, use [Form](./components-form-guidance.md) section headings instead.
- **A changing number of steps:** if a form has conditional logic, so answers add or remove steps, the total shown would be wrong partway through.
- **Non-linear tasks:** if people can complete sections in any order, a step indicator implies a sequence that does not exist. Consider a list of sections with their status.
- **Site navigation:** the step indicator is not a navigation control. Use [Side Navigation](./components-side-navigation-guidance.md) or [Breadcrumb](./components-breadcrumb-guidance.md) to show where a page sits in a site.

## Usability guidance

Put the name of the whole process above the step indicator and the current step's title below it, as the page heading:

```html
    <p class="hds-h5" style="margin: 0 0 1rem;">Request a Speaker</p>

<div class="usa-step-indicator">
  <ol class="usa-step-indicator__segments" role="list" aria-label="Progress">
  <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
    <span class="usa-step-indicator__segment-label">Background <span class="usa-sr-only">completed</span></span>
  </li>
  <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
    <span class="usa-step-indicator__segment-label">Contact information</span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Event details <span class="usa-sr-only">not completed</span></span>
  </li>
  <li class="usa-step-indicator__segment">
    <span class="usa-step-indicator__segment-label">Documents <span class="usa-sr-only">not completed</span></span>
  </li>
  </ol>
</div>
    <h1 class="hds-h2" style="margin-top: 2rem;">Contact information</h1>
    <form class="usa-form">
      <div class="usa-form-group">
        <label class="usa-label" for="speaker-first-name">First name</label>
        <input class="usa-input" id="speaker-first-name" name="speaker-first-name" type="text" autocomplete="given-name" />
      </div>
      <div class="usa-form-group">
        <label class="usa-label" for="speaker-last-name">Last name</label>
        <input class="usa-input" id="speaker-last-name" name="speaker-last-name" type="text" autocomplete="family-name" />
      </div>
      <div class="usa-form-group">
        <label class="usa-label" for="speaker-organization">Organization</label>
        <input class="usa-input" id="speaker-organization" name="speaker-organization" type="text" autocomplete="organization" />
      </div>
      <button class="usa-button usa-button--outline" type="button">Back</button>
      <button class="usa-button" type="button">Continue</button>
    </form>
```

- **Give the page its own heading.** Titles in the step indicator are not the page heading. Place the step indicator above the page `<h1>`, and use the current step's title as that heading. The step indicator then needs no USWDS header.
- **Keep titles as short as possible.** Aim for one or two words per step. Titles wrap within their segment, so long titles make the row uneven.
- **Captions are optional.** Use them to say what a step covers ("Name and contact details"), not to repeat the title.
- **Place navigation outside.** The step indicator is not interactive. If people need links or buttons to move between steps, such as Back and Continue, put them below the form.
- **Show errors where they are.** Mark a step with an error only when its answers need fixing, and explain the error on that step's page.
- **Small screens:** the default form collapses to bars only. If people need to see their position on small screens, use the condensed form, which always shows the "Step X of Y" line.

> **Differs from USWDS:** USWDS recommends showing "step of total" (such as "Step 2 of 4") next to the page heading. The HDS default form shows the count through the bars and their titles instead; the condensed form keeps the "Step X of Y" line.

> **Differs from Figma:** Three type details follow the HDS type ramp rather than Figma: step titles use the ramp's tighter tracking (−0.02em, about −0.32px at 16px, where Figma shows −0.5px); captions use the ramp's 1.35 line height (Figma 16/12, about 1.33); and the "Step X of Y" line uses the caption style, where Figma sets it in Inter.

## Legacy USWDS support

Step indicator markup from an existing USWDS site renders in HDS styles with no changes. That includes the USWDS header, which repeats the step title and shows the step number in a circle. HDS styles the header as a plain "3 of 4" line in caption type rather than hiding it, so content inside it stays visible on migrated sites.

```html
<div class="usa-step-indicator" aria-label="progress">
  <ol class="usa-step-indicator__segments">
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
      <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    </li>
    <li class="usa-step-indicator__segment">
      <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    </li>
  </ol>
  <div class="usa-step-indicator__header">
    <h4 class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">
        <span class="usa-sr-only">Step</span>
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
      <span class="usa-step-indicator__heading-text">Opportunity preferences</span>
    </h4>
  </div>
</div>
```

For new pages, drop the header and use the current step's title as the page heading (see [Usability guidance](#usability-guidance)). If you keep the header, use the heading level that fits your page outline rather than the `<h4>` in the USWDS sample code. HDS Figma shows no header on the default step indicator. Whether HDS should hide the header on the default form to match is under design review; for now it stays visible.

The USWDS `--counters`, `--counters-sm`, `--center`, and `--no-labels` variants are supported for existing sites only. They are not part of the HDS design, so use the default or condensed form on new pages.

```html
    <div style="display: flex; flex-direction: column; gap: 2rem;">

<div class="usa-step-indicator usa-step-indicator--counters" aria-label="progress">
  <ol class="usa-step-indicator__segments">
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
      <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    </li>
    <li class="usa-step-indicator__segment">
      <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    </li>
  </ol>
  <div class="usa-step-indicator__header">
    <h4 class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">
        <span class="usa-sr-only">Step</span>
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
      <span class="usa-step-indicator__heading-text">Opportunity preferences</span>
    </h4>
  </div>
</div>

<div class="usa-step-indicator usa-step-indicator--counters-sm" aria-label="progress">
  <ol class="usa-step-indicator__segments">
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
      <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    </li>
    <li class="usa-step-indicator__segment">
      <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    </li>
  </ol>
  <div class="usa-step-indicator__header">
    <h4 class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">
        <span class="usa-sr-only">Step</span>
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
      <span class="usa-step-indicator__heading-text">Opportunity preferences</span>
    </h4>
  </div>
</div>

<div class="usa-step-indicator usa-step-indicator--center" aria-label="progress">
  <ol class="usa-step-indicator__segments">
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
      <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    </li>
    <li class="usa-step-indicator__segment">
      <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    </li>
  </ol>
  <div class="usa-step-indicator__header">
    <h4 class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">
        <span class="usa-sr-only">Step</span>
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
      <span class="usa-step-indicator__heading-text">Opportunity preferences</span>
    </h4>
  </div>
</div>

<div class="usa-step-indicator usa-step-indicator--no-labels" aria-label="progress">
  <ol class="usa-step-indicator__segments">
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Personal information <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--complete">
      <span class="usa-step-indicator__segment-label">Academic background <span class="usa-sr-only">completed</span></span>
    </li>
    <li class="usa-step-indicator__segment usa-step-indicator__segment--current" aria-current="true">
      <span class="usa-step-indicator__segment-label">Opportunity preferences</span>
    </li>
    <li class="usa-step-indicator__segment">
      <span class="usa-step-indicator__segment-label">Review and submit <span class="usa-sr-only">not completed</span></span>
    </li>
  </ol>
  <div class="usa-step-indicator__header">
    <h4 class="usa-step-indicator__heading">
      <span class="usa-step-indicator__heading-counter">
        <span class="usa-sr-only">Step</span>
        <span class="usa-step-indicator__current-step">3</span>
        <span class="usa-step-indicator__total-steps">of 4</span>
      </span>
      <span class="usa-step-indicator__heading-text">Opportunity preferences</span>
    </h4>
  </div>
</div>
    </div>
```

- **Numbered circles** (`--counters`, `--counters-sm`) use HDS colors on every palette: filled for completed and current steps, outlined for upcoming ones. Circles are one blue darker than their bars so the numbers stay white and readable. On the blue palette, circles match their bars and the numbers are dark blue. They show the number only, without the check icon. The error state is not designed for numbered circles.
- **No labels** (`--no-labels`) hides titles visually but keeps them for screen readers, the same way condensed does.

For a full multi-page form built from unmodified USWDS markup, see the [Multi-Step Form guide](https://nasa.github.io/hds-core/?path=/story/guides-existing-uswds-site-multi-step-form--form-templates).

## Accessibility

- **Label the list:** add `role="list"` and `aria-label="Progress"` to the `<ol>`. Safari with VoiceOver stops announcing a list once its numbers are hidden, and `role="list"` restores it. USWDS puts the label on the outer `<div>`, where screen readers can ignore it.
- **Mark the current step:** add `aria-current="true"` to the current `<li>`.
- **State every other step in text:** inside each non-current label, add visually hidden status text: `<span class="usa-sr-only">completed</span>`, `<span class="usa-sr-only">not completed</span>`, or for an error step, `<span class="usa-sr-only">not completed, has errors</span>`. Bar color and icons are never the only signal: upcoming bars are deliberately quiet, at lower contrast than USWDS asks for pending segments, and the complete check icon is low contrast on light backgrounds, so the status text is what carries each step's state.
- **Keep titles in condensed markup.** Condensed hides titles visually but screen readers still read them, so every step keeps its name. Do not use `display: none` or `aria-hidden` to hide them yourself.
- **High contrast modes:** in forced colors (such as Windows contrast themes), the bars and icons switch to system colors, and an error bar becomes an outline.
- **Not focusable:** the step indicator contains no links or buttons and is not in the tab order.

See [Accessibility](./foundations-accessibility.md) for HDS-wide guidance and the [USWDS step indicator accessibility tests](https://designsystem.digital.gov/components/step-indicator/accessibility-tests/) for component-specific manual testing guidance.
