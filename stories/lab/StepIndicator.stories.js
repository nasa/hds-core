// ============================================================
// Step Indicator — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none.
//
// USWDS docs:   https://designsystem.digital.gov/components/step-indicator/
// USWDS styles: packages/usa-step-indicator/src/styles/_usa-step-indicator.scss
// USWDS JS:     none. Step state (complete, current, pending) is authored
//               in the markup.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Step Indicator".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, paletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Step Indicator',
  parameters: labParams,
};

// --- Helpers ---

/** A real, public, multi-step NASA process: the FOIA request lifecycle (foia.nasa.gov). */
const foiaSteps = [
  'Submit your request',
  'NASA acknowledges receipt',
  'Records are searched and reviewed',
  'NASA responds with a determination',
];

/**
 * @param {object} options
 * @param {number} options.currentStep 1-indexed current step
 * @param {string} options.modifier    Extra `.usa-step-indicator--*` modifier class
 * @param {string[]} options.steps     Step labels
 */
const stepIndicator = ({ currentStep = 3, modifier = '', steps = foiaSteps } = {}) => {
  const segments = steps
    .map((text, i) => {
      const stepNum = i + 1;
      let className = 'usa-step-indicator__segment';
      let status = '';
      if (stepNum < currentStep) {
        className += ' usa-step-indicator__segment--complete';
        status = ' <span class="usa-sr-only">completed</span>';
      } else if (stepNum === currentStep) {
        className += ' usa-step-indicator__segment--current';
      } else {
        status = ' <span class="usa-sr-only">not completed</span>';
      }
      const ariaCurrent = stepNum === currentStep ? ' aria-current="true"' : '';
      return `
        <li class="${className}"${ariaCurrent}>
          <span class="usa-step-indicator__segment-label">${text}${status}</span>
        </li>`;
    })
    .join('');

  return `
    <div class="usa-step-indicator${modifier ? ` ${modifier}` : ''}">
      <ol class="usa-step-indicator__segments">
        ${segments}
      </ol>
      <div class="usa-step-indicator__header">
        <h4 class="usa-step-indicator__heading">
          <span class="usa-step-indicator__heading-counter">
            <span class="usa-sr-only">Step</span>
            <span class="usa-step-indicator__current-step">${currentStep}</span>
            <span class="usa-step-indicator__total-steps">of ${steps.length}</span>
          </span>
          <span class="usa-step-indicator__heading-text">${steps[currentStep - 1]}</span>
        </h4>
      </div>
    </div>`;
};

const currentStepArgTypes = {
  currentStep: {
    control: 'select',
    options: [1, 2, 3, 4],
    name: 'Current step',
  },
};

// --- Variants ---

export const Default = {
  name: 'Default (with labels)',
  tags: ['!dev', '!test'],
  args: { currentStep: 3 },
  argTypes: currentStepArgTypes,
  render: (args = {}) => stepIndicator(args),
};

export const Counters = {
  name: 'Counters',
  tags: ['!dev', '!test'],
  args: { currentStep: 3 },
  argTypes: currentStepArgTypes,
  render: (args = {}) => stepIndicator({ ...args, modifier: 'usa-step-indicator--counters' }),
};

export const CountersSmall = {
  name: 'Counters, small',
  tags: ['!dev', '!test'],
  render: () => stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--counters-sm' }),
};

export const NoLabels = {
  name: 'No labels',
  tags: ['!dev', '!test'],
  render: () => stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--no-labels' }),
};

export const Centered = {
  name: 'Centered',
  tags: ['!dev', '!test'],
  render: () => stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--center' }),
};

export const ProgressPositions = {
  name: 'Progress positions',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('First step (nothing complete)', stepIndicator({ currentStep: 1 })),
      block('Middle step (some complete, some pending)', stepIndicator({ currentStep: 2 })),
      block('Last step (all prior steps complete)', stepIndicator({ currentStep: 4 })),
    ]),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    stack([
      block('Default (with labels)', stepIndicator(args)),
      block('Counters', stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--counters' })),
      block('Counters, small', stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--counters-sm' })),
      block('No labels', stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--no-labels' })),
      block('Centered', stepIndicator({ currentStep: 3, modifier: 'usa-step-indicator--center' })),
      block(
        'Progress positions',
        stack([
          block('First step', stepIndicator({ currentStep: 1 })),
          block('Middle step', stepIndicator({ currentStep: 2 })),
          block('Last step', stepIndicator({ currentStep: 4 })),
        ]),
      ),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: paletteRender(AllVariants.render),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: paletteRender(AllVariants.render),
};
