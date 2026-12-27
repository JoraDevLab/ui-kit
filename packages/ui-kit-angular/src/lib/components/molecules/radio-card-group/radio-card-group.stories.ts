import { Meta, StoryObj } from '@storybook/angular';
import { JuiRadioCardGroupComponent } from './radio-card-group.component';
import { JuiRadioCardComponent } from '../radio-card/radio-card.component';

const meta: Meta<JuiRadioCardGroupComponent> = {
  title: 'UI Kit/Forms/RadioCardGroup',
  component: JuiRadioCardGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    columns: { control: { type: 'number', min: 1, max: 4 } },
  },
};

export default meta;
type Story = StoryObj<JuiRadioCardGroupComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, selected: 'kanban' },
    moduleMetadata: { imports: [JuiRadioCardComponent] },
    template: `
      <jui-radio-card-group [columns]="columns">
        <jui-radio-card value="kanban" icon="🗃️" title="Kanban board" description="Cards flow across columns." [selected]="selected === 'kanban'"></jui-radio-card>
        <jui-radio-card value="scrum" icon="🏃" title="Scrum sprint" description="Fixed-length iterations." [selected]="selected === 'scrum'"></jui-radio-card>
        <jui-radio-card value="timeline" icon="📅" title="Timeline" description="Dated bars with dependencies." [selected]="selected === 'timeline'"></jui-radio-card>
        <jui-radio-card value="list" icon="📝" title="Simple list" description="One flat list of tasks." [selected]="selected === 'list'"></jui-radio-card>
      </jui-radio-card-group>
    `,
  }),
  args: { columns: 2 },
};

export const ThreeColumns: Story = {
  render: () => ({
    moduleMetadata: { imports: [JuiRadioCardComponent] },
    template: `
      <jui-radio-card-group [columns]="3">
        <jui-radio-card value="kanban" icon="🗃️" title="Kanban" description="Columns and cards." [selected]="false"></jui-radio-card>
        <jui-radio-card value="timeline" icon="📅" title="Timeline" description="Bars + dependencies." [selected]="true"></jui-radio-card>
        <jui-radio-card value="list" icon="📝" title="Simple list" description="One flat list." [selected]="false"></jui-radio-card>
      </jui-radio-card-group>
    `,
  }),
};
