import { Meta, StoryObj } from '@storybook/angular';
import { JuiExpandableComponent } from './expandable.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoExpandableBasicComponent } from './demo/basic';
import { JuiDemoExpandableInertComponent } from './demo/inert';

const meta: Meta<JuiExpandableComponent> = {
  title: 'UI Kit/Data Display/Expandable',
  component: JuiExpandableComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiExpandableComponent>;

export const Collapsed: Story = {
  render: () => ({
    template: `
      <jui-expandable label="Advanced settings">
        <div style="padding:12px 0;color:var(--jui-c-text-secondary);font-size:var(--jui-s-sm)">
          Hidden content revealed on expand.
        </div>
      </jui-expandable>
    `,
  }),
};

export const DefaultOpen: Story = {
  render: () => ({
    template: `
      <jui-expandable label="Sort rules" [defaultOpen]="true">
        <div style="padding:12px 0;display:flex;flex-direction:column;gap:8px;font-size:var(--jui-s-sm);color:var(--jui-c-text-secondary)">
          <div>1. Priority</div>
          <div>2. Last updated</div>
          <div>3. Assignee</div>
        </div>
      </jui-expandable>
    `,
  }),
};

export const Multiple: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:4px;max-width:400px">
        <jui-expandable label="General settings" [defaultOpen]="true">
          <div style="padding:12px 0;font-size:var(--jui-s-sm);color:var(--jui-c-text-secondary)">Name, layout, category.</div>
        </jui-expandable>
        <jui-expandable label="Sort rules">
          <div style="padding:12px 0;font-size:var(--jui-s-sm);color:var(--jui-c-text-secondary)">Priority, then updated, then assignee.</div>
        </jui-expandable>
        <jui-expandable label="Notification settings">
          <div style="padding:12px 0;font-size:var(--jui-s-sm);color:var(--jui-c-text-secondary)">Email, push, weekly digest.</div>
        </jui-expandable>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoExpandableBasicComponent),
  name: 'Docs: Sections',
  tags: ['no-screenshot'],
};

export const DocsInert: Story = {
  ...demoStory(JuiDemoExpandableInertComponent),
  name: 'Docs: Custom trigger and focusable content',
  tags: ['no-screenshot'],
};
