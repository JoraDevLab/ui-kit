import { Meta, StoryObj } from '@storybook/angular';
import { JuiCardComponent, JuiCardVariant } from './card.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoCardBasicComponent } from './demo/basic';
import { JuiDemoCardVariantsComponent } from './demo/variants';
import { JuiDemoCardNestedComponent } from './demo/nested';

const meta: Meta<JuiCardComponent> = {
  title: 'UI Kit/General/Card',
  component: JuiCardComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'sm', 'glass', 'tinted', 'hero', 'ghost', 'primary'] satisfies JuiCardVariant[],
    },
  },
  render: (args) => ({
    props: args,
    template: `<jui-card [variant]="variant" style="padding:16px">Card content goes here</jui-card>`,
  }),
};

export default meta;
type Story = StoryObj<JuiCardComponent>;

export const Default: Story = { args: { variant: 'default' } };
export const Glass: Story = { args: { variant: 'glass' } };
export const Tinted: Story = { args: { variant: 'tinted' } };
export const Hero: Story = { args: { variant: 'hero' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Primary: Story = { args: { variant: 'primary' } };

export const AllVariants: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:12px;max-width:320px">
        <jui-card variant="default" style="padding:16px">default</jui-card>
        <jui-card variant="sm" style="padding:8px">sm</jui-card>
        <jui-card variant="glass" style="padding:16px">glass</jui-card>
        <jui-card variant="tinted" style="padding:16px">tinted</jui-card>
        <jui-card variant="hero" style="padding:16px">hero</jui-card>
        <jui-card variant="ghost" style="padding:16px">ghost</jui-card>
        <jui-card variant="primary" style="padding:16px">primary</jui-card>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoCardBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsVariants: Story = {
  ...demoStory(JuiDemoCardVariantsComponent),
  name: 'Docs: Variants',
  tags: ['no-screenshot'],
};

export const DocsNested: Story = {
  ...demoStory(JuiDemoCardNestedComponent),
  name: 'Docs: Nested',
  tags: ['no-screenshot'],
};
