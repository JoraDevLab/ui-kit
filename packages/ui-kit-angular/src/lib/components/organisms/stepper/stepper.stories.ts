import { Meta, StoryObj } from '@storybook/angular';
import { JuiStepperComponent } from './stepper.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoStepperWizardComponent } from './demo/wizard';

const STEPS = [{ label: 'Details' }, { label: 'Settings' }, { label: 'Members' }, { label: 'Review' }];

const meta: Meta<JuiStepperComponent> = {
  title: 'UI Kit/Navigation/Stepper',
  component: JuiStepperComponent,
  tags: ['autodocs'],
  argTypes: {
    currentStep: {
      control: { type: 'number', min: 0, max: 3 },
      description: 'Index of the active step (0-based)',
    },
  },
  render: (args) => ({
    props: { ...args, steps: STEPS },
    template: `<jui-stepper [steps]="steps" [currentStep]="currentStep"></jui-stepper>`,
  }),
};

export default meta;
type Story = StoryObj<JuiStepperComponent>;

export const Step1: Story = {
  args: { currentStep: 0 },
};

export const Step2: Story = {
  args: { currentStep: 1 },
};

export const Step3: Story = {
  args: { currentStep: 2 },
};

export const LastStep: Story = {
  args: { currentStep: 3 },
};

export const Interactive: Story = {
  args: { currentStep: 1 },
  render: (args) => ({
    props: { ...args, steps: STEPS },
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:600px">
        <jui-stepper [steps]="steps" [currentStep]="currentStep"></jui-stepper>
        <p style="font-size:13px;color:var(--jui-c-text-secondary)">
          Use the Controls panel to change currentStep (0-3).
        </p>
      </div>
    `,
  }),
};

export const DocsWizard: Story = {
  ...demoStory(JuiDemoStepperWizardComponent),
  name: 'Docs: Wizard',
  tags: ['no-screenshot'],
};
