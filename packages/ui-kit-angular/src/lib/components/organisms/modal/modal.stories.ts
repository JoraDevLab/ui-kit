import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiModalComponent } from './modal.component';
import { JuiButtonComponent } from '../../atoms/button/button.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoModalBasicComponent } from './demo/basic';
import { JuiDemoModalSizesComponent } from './demo/sizes';
import { JuiDemoModalGuardedCloseComponent } from './demo/guarded-close';

const meta: Meta<JuiModalComponent> = {
  title: 'UI Kit/Overlay/Modal',
  component: JuiModalComponent,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the modal is visible' },
    title: { control: 'text', description: 'Modal title' },
    description: { control: 'text', description: 'Optional subtitle/description' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'full'],
      description: 'Width preset',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <jui-modal [open]="open" [title]="title" [description]="description" [size]="size">
        <p style="color:var(--jui-c-text-secondary);font-size:14px;line-height:1.6">
          Modal content goes here. Place any form, list, or information inside.
        </p>
      </jui-modal>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiModalComponent>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Edit Project',
    description: 'Update the project settings below.',
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    open: true,
    title: 'Confirm action',
    description: '',
    size: 'sm',
  },
  render: (args) => ({
    props: args,
    template: `
      <jui-modal [open]="open" [title]="title" [size]="size">
        <p style="color:var(--jui-c-text-secondary);font-size:14px">Are you sure you want to proceed?</p>
      </jui-modal>
    `,
  }),
};

export const Large: Story = {
  args: {
    open: true,
    title: 'Add Members',
    description: 'Select people to add to this workspace',
    size: 'lg',
  },
  render: (args) => ({
    props: args,
    template: `
      <jui-modal [open]="open" [title]="title" [description]="description" [size]="size">
        <div style="display:flex;flex-direction:column;gap:8px;min-height:200px">
          <p style="color:var(--jui-c-text-secondary);font-size:14px">Member list would appear here.</p>
        </div>
      </jui-modal>
    `,
  }),
};

export const WithFooter: Story = {
  decorators: [moduleMetadata({ imports: [JuiButtonComponent] })],
  args: {
    open: true,
    title: 'New Project',
    description: 'Fill in the details to create a new project.',
    size: 'md',
  },
  render: (args) => ({
    props: args,
    template: `
      <jui-modal [open]="open" [title]="title" [description]="description" [size]="size">
        <p style="color:var(--jui-c-text-secondary);font-size:14px;line-height:1.6">Form fields would appear here.</p>
        <div footer style="display:flex;gap:8px;justify-content:flex-end">
          <button juiButton variant="ghost">Cancel</button>
          <button juiButton variant="hero">Create</button>
        </div>
      </jui-modal>
    `,
  }),
};

export const Closed: Story = {
  args: {
    open: false,
    title: 'Hidden Modal',
    size: 'md',
  },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoModalBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsSizes: Story = {
  ...demoStory(JuiDemoModalSizesComponent),
  name: 'Docs: Sizes',
  tags: ['no-screenshot'],
};

export const DocsGuardedClose: Story = {
  ...demoStory(JuiDemoModalGuardedCloseComponent),
  name: 'Docs: Guarded close',
  tags: ['no-screenshot'],
};
