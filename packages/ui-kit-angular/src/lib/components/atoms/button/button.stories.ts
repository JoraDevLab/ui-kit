import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiButtonComponent, JuiButtonVariant, JuiButtonSize } from './button.component';
import { JuiIconComponent } from '../../../icons/icon.component';
import { juiMask } from '../../../icons/icon.types';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoButtonBasicComponent } from './demo/basic';
import { JuiDemoButtonVariantsComponent } from './demo/variants';
import { JuiDemoButtonSizesComponent } from './demo/sizes';
import { JuiDemoButtonDisabledComponent } from './demo/disabled';

const PLUS = juiMask(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11 5h2v14h-2zM5 11h14v2H5z"/></svg>',
);

const meta: Meta<JuiButtonComponent> = {
  title: 'UI Kit/General/Button',
  component: JuiButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['hero', 'support', 'secondary', 'ghost', 'danger', 'success', 'icon'] satisfies JuiButtonVariant[],
      description: 'Visual style',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'pill', 'icon', 'touch'] satisfies JuiButtonSize[],
      description: 'Size preset',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Button</button>`,
  }),
};

export default meta;
type Story = StoryObj<JuiButtonComponent>;

export const Hero: Story = {
  args: { variant: 'hero', size: 'md', disabled: false },
};

export const Support: Story = {
  args: { variant: 'support', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Support</button>`,
  }),
};

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Secondary</button>`,
  }),
};

export const Ghost: Story = {
  args: { variant: 'ghost', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Ghost</button>`,
  }),
};

export const Danger: Story = {
  args: { variant: 'danger', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Delete</button>`,
  }),
};

export const Success: Story = {
  args: { variant: 'success', size: 'md', disabled: false },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Confirm</button>`,
  }),
};

export const Disabled: Story = {
  args: { variant: 'hero', size: 'md', disabled: true },
  render: (args) => ({
    props: args,
    template: `<button juiButton [variant]="variant" [size]="size" [disabled]="disabled">Disabled</button>`,
  }),
};

export const AllVariants: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button juiButton variant="hero">Hero</button>
        <button juiButton variant="support">Support</button>
        <button juiButton variant="secondary">Secondary</button>
        <button juiButton variant="ghost">Ghost</button>
        <button juiButton variant="danger">Danger</button>
        <button juiButton variant="success">Success</button>
        <button juiButton variant="hero" [disabled]="true">Disabled</button>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button juiButton variant="hero" size="sm">Small</button>
        <button juiButton variant="hero" size="md">Medium</button>
        <button juiButton variant="hero" size="lg">Large</button>
        <button juiButton variant="hero" size="pill">Pill</button>
      </div>
    `,
  }),
};

/** Every variant with an icon, every size, and `<a juiButton>` links, enabled and disabled. */
export const NativeElements: Story = {
  tags: ['matrix'],
  decorators: [moduleMetadata({ imports: [JuiButtonComponent, JuiIconComponent] })],
  render: () => ({
    props: { plus: PLUS },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
        <button juiButton>Hero</button>
        <button juiButton variant="support">Support</button>
        <button juiButton variant="secondary"><jui-icon [value]="plus" /> Secondary</button>
        <button juiButton variant="ghost">Ghost</button>
        <button juiButton variant="danger">Danger</button>
        <button juiButton variant="success">Success</button>
        <button juiButton variant="icon" aria-label="Add"><jui-icon [value]="plus" /></button>
        <button juiButton [disabled]="true">Disabled</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:12px">
        <button juiButton size="sm">Small</button>
        <button juiButton size="lg">Large</button>
        <button juiButton size="pill">Pill</button>
        <a juiButton variant="ghost" href="#">Link</a>
        <a juiButton variant="secondary" href="#" [disabled]="true">Disabled link</a>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoButtonBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsVariants: Story = {
  ...demoStory(JuiDemoButtonVariantsComponent),
  name: 'Docs: Variants',
  tags: ['no-screenshot'],
};

export const DocsSizes: Story = {
  ...demoStory(JuiDemoButtonSizesComponent),
  name: 'Docs: Sizes',
  tags: ['no-screenshot'],
};

export const DocsDisabled: Story = {
  ...demoStory(JuiDemoButtonDisabledComponent),
  name: 'Docs: Disabled',
  tags: ['no-screenshot'],
};
