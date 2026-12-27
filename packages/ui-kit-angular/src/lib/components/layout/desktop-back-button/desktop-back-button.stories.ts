import { Meta, StoryObj } from '@storybook/angular';
import { JuiDesktopBackButtonComponent } from './desktop-back-button.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoDesktopBackButtonBasicComponent } from './demo/basic';

const meta: Meta<JuiDesktopBackButtonComponent> = {
  title: 'UI Kit/Navigation/DesktopBackButton',
  component: JuiDesktopBackButtonComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiDesktopBackButtonComponent>;

export const Default: Story = {
  args: {
    title: 'Back to List',
  },
};

export const CustomTitle: Story = {
  args: {
    title: 'Back to Projects',
  },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoDesktopBackButtonBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};
