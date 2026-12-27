import { Meta, StoryObj } from '@storybook/angular';
import { JuiConfirmationModalComponent } from './confirmation-modal.component';
import { JuiButtonVariant } from '../../atoms/button/button.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoModalConfirmComponent } from '../modal/demo/confirm';

const meta: Meta<JuiConfirmationModalComponent> = {
  title: 'UI Kit/Feedback/ConfirmationModal',
  component: JuiConfirmationModalComponent,
  tags: ['autodocs'],
  argTypes: {
    confirmVariant: {
      control: 'select',
      options: ['hero', 'support', 'secondary', 'ghost', 'danger', 'success', 'icon'] satisfies JuiButtonVariant[],
      description: 'Variant of the confirm button',
    },
  },
};

export default meta;
type Story = StoryObj<JuiConfirmationModalComponent>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Delete item?',
    description: 'This action cannot be undone.',
    confirmLabel: 'Delete',
    confirmVariant: 'danger',
    cancelLabel: 'Cancel',
  },
};

export const CustomLabels: Story = {
  args: {
    open: true,
    title: 'Unsaved changes',
    description: 'You have unsaved changes. Are you sure you want to leave?',
    confirmLabel: 'Leave',
    confirmVariant: 'danger',
    cancelLabel: 'Stay',
  },
};

export const SuccessConfirm: Story = {
  args: {
    open: true,
    title: 'Apply template?',
    description: 'This will overwrite the current project configuration.',
    confirmLabel: 'Apply',
    confirmVariant: 'success',
    cancelLabel: 'Cancel',
  },
};

export const DocsConfirm: Story = {
  ...demoStory(JuiDemoModalConfirmComponent),
  name: 'Docs: Confirmation',
  tags: ['no-screenshot'],
};
