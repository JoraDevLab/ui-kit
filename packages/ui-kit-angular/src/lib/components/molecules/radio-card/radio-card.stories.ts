import { Meta, StoryObj } from '@storybook/angular';
import { JuiRadioCardComponent } from './radio-card.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoRadioCardBasicComponent } from './demo/basic';
import { JuiDemoRadioCardColumnsComponent } from './demo/columns';

const meta: Meta<JuiRadioCardComponent> = {
  title: 'UI Kit/Forms/RadioCard',
  component: JuiRadioCardComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiRadioCardComponent>;

export const Default: Story = {
  args: {
    value: 'kanban',
    icon: '🗃️',
    title: 'Kanban board',
    description: 'Cards flow across columns. Fast and visual.',
    selected: false,
  },
};

export const Selected: Story = {
  args: {
    value: 'kanban',
    icon: '🗃️',
    title: 'Kanban board',
    description: 'Cards flow across columns. Fast and visual.',
    selected: true,
  },
};

export const CardGroup: Story = {
  render: () => ({
    template: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:560px">
        <jui-radio-card value="kanban" icon="🗃️" title="Kanban board" description="Cards flow across columns." [selected]="false"></jui-radio-card>
        <jui-radio-card value="scrum" icon="🏃" title="Scrum sprint" description="Fixed-length iterations." [selected]="true"></jui-radio-card>
        <jui-radio-card value="timeline" icon="📅" title="Timeline" description="Dated bars with dependencies." [selected]="false"></jui-radio-card>
        <jui-radio-card value="list" icon="📝" title="Simple list" description="One flat list of tasks." [selected]="false"></jui-radio-card>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoRadioCardBasicComponent),
  name: 'Docs: Two columns',
  tags: ['no-screenshot'],
};

export const DocsColumns: Story = {
  ...demoStory(JuiDemoRadioCardColumnsComponent),
  name: 'Docs: One column',
  tags: ['no-screenshot'],
};
