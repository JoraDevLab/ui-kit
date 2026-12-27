import { Meta, StoryObj } from '@storybook/angular';
import { JuiSpinboxComponent } from './spinbox.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSpinboxBasicComponent } from './demo/basic';
import { JuiDemoSpinboxSizesComponent } from './demo/sizes';

const meta: Meta<JuiSpinboxComponent> = {
  title: 'UI Kit/Forms/Spinbox',
  component: JuiSpinboxComponent,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'number', description: 'Minimum allowed value' },
    max: { control: 'number', description: 'Maximum allowed value' },
    step: { control: 'number', description: 'Increment/decrement step' },
    ariaLabel: { control: 'text', description: 'Accessible name of the number field' },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant',
    },
  },
};

export default meta;
type Story = StoryObj<JuiSpinboxComponent>;

export const Default: Story = {
  args: { min: 0, max: 99, step: 1, size: 'md', ariaLabel: 'Guests' },
};

export const SteppedRange: Story = {
  args: { min: 2, max: 64, step: 2, size: 'md', ariaLabel: 'Seats (in pairs)' },
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:16px;align-items:center">
        <jui-spinbox size="sm" [min]="0" [max]="99" ariaLabel="Small"></jui-spinbox>
        <jui-spinbox size="md" [min]="0" [max]="99" ariaLabel="Medium"></jui-spinbox>
        <jui-spinbox size="lg" [min]="0" [max]="99" ariaLabel="Large"></jui-spinbox>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoSpinboxBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsSizes: Story = {
  ...demoStory(JuiDemoSpinboxSizesComponent),
  name: 'Docs: Sizes',
  tags: ['no-screenshot'],
};
