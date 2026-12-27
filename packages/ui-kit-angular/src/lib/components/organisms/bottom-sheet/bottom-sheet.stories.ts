import { Meta, StoryObj } from '@storybook/angular';
import { JuiBottomSheetComponent, JuiBottomSheetHeight } from './bottom-sheet.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoBottomSheetBasicComponent } from './demo/basic';
import { JuiDemoBottomSheetNoTitleComponent } from './demo/no-title';

const meta: Meta<JuiBottomSheetComponent> = {
  title: 'UI Kit/Overlay/BottomSheet',
  component: JuiBottomSheetComponent,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean', description: 'Whether the sheet is visible' },
    title: { control: 'text', description: 'Sheet title in the header' },
    height: {
      control: 'radio',
      options: ['50', '75', '90'] satisfies JuiBottomSheetHeight[],
      description: 'Sheet height as % of viewport',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="position:relative;height:600px;overflow:hidden;background:var(--jui-c-bg);border-radius:12px">
        <jui-bottom-sheet [open]="open" [title]="title" [height]="height">
          <div style="display:flex;flex-direction:column;gap:12px;padding:4px 0">
            <p style="color:var(--jui-c-text-secondary);font-size:14px;line-height:1.6">
              Bottom sheet content goes here. Ideal for quick actions and contextual menus.
            </p>
          </div>
        </jui-bottom-sheet>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiBottomSheetComponent>;

export const Default: Story = {
  args: { open: true, title: 'Options', height: '75' },
};

export const Half: Story = {
  args: { open: true, title: 'Quick Actions', height: '50' },
  render: (args) => ({
    props: args,
    template: `
      <div style="position:relative;height:600px;overflow:hidden;background:var(--jui-c-bg);border-radius:12px">
        <jui-bottom-sheet [open]="open" [title]="title" [height]="height">
          <div style="display:flex;flex-direction:column;gap:10px">
            <p style="color:var(--jui-c-text-secondary);font-size:14px">Select an action:</p>
            <p style="font-size:14px">✏️ Edit Project</p>
            <p style="font-size:14px">📤 Export Report</p>
            <p style="font-size:14px;color:var(--jui-c-danger)">🗑️ Delete Project</p>
          </div>
        </jui-bottom-sheet>
      </div>
    `,
  }),
};

export const Tall: Story = {
  args: { open: true, title: 'Select Members', height: '90' },
  render: (args) => ({
    props: args,
    template: `
      <div style="position:relative;height:600px;overflow:hidden;background:var(--jui-c-bg);border-radius:12px">
        <jui-bottom-sheet [open]="open" [title]="title" [height]="height">
          <div style="display:flex;flex-direction:column;gap:8px">
            <p style="color:var(--jui-c-text-secondary);font-size:14px">Member list would appear here.</p>
          </div>
        </jui-bottom-sheet>
      </div>
    `,
  }),
};

export const NoTitle: Story = {
  args: { open: true, title: '', ariaLabel: 'Task options', height: '50' },
  render: (args) => ({
    props: args,
    template: `
      <div style="position:relative;height:400px;overflow:hidden;background:var(--jui-c-bg);border-radius:12px">
        <jui-bottom-sheet [open]="open" [title]="title" [ariaLabel]="ariaLabel" [height]="height">
          <p style="font-size:14px;color:var(--jui-c-text-secondary)">Sheet without a title header.</p>
        </jui-bottom-sheet>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoBottomSheetBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsNoTitle: Story = {
  ...demoStory(JuiDemoBottomSheetNoTitleComponent),
  name: 'Docs: Without a title',
  tags: ['no-screenshot'],
};
