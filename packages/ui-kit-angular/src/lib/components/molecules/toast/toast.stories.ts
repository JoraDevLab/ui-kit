import { Meta, StoryObj } from '@storybook/angular';
import { JuiToastComponent, JuiToastType } from './toast.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoToastTypesComponent } from './demo/types';
import { JuiDemoToastStackComponent } from './demo/stack';

const meta: Meta<JuiToastComponent> = {
  title: 'UI Kit/Feedback/Toast',
  component: JuiToastComponent,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'warning', 'error', 'info'] satisfies JuiToastType[],
    },
  },
};

export default meta;
type Story = StoryObj<JuiToastComponent>;

export const Info: Story = {
  args: {
    type: 'info',
    title: 'Project updated',
    description: 'Your changes have been saved.',
  },
};

export const Success: Story = {
  args: {
    type: 'success',
    title: 'Member added',
    description: 'Acme Corp has been added to the workspace.',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    title: 'Incomplete form',
    description: 'Not all fields are filled. Continue anyway?',
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    title: 'Failed to save',
    description: 'An error occurred. Please try again.',
  },
};

export const TitleOnly: Story = {
  args: {
    type: 'success',
    title: 'Saved successfully',
  },
};

export const AllTypes: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:8px;max-width:360px">
        <jui-toast type="info" title="Info" description="Something to note."></jui-toast>
        <jui-toast type="success" title="Success" description="Everything went well."></jui-toast>
        <jui-toast type="warning" title="Warning" description="Check before proceeding."></jui-toast>
        <jui-toast type="error" title="Error" description="Something went wrong."></jui-toast>
      </div>
    `,
  }),
};

export const DocsTypes: Story = {
  ...demoStory(JuiDemoToastTypesComponent),
  name: 'Docs: Types',
  tags: ['no-screenshot'],
};

export const DocsStack: Story = {
  ...demoStory(JuiDemoToastStackComponent),
  name: 'Docs: A list with dismissal',
  tags: ['no-screenshot'],
};
