import { Meta, StoryObj } from '@storybook/angular';
import { JuiSyncIndicatorComponent, JuiSyncState } from './sync-indicator.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSyncIndicatorStatesComponent } from './demo/states';
import { JuiDemoSyncIndicatorAnnouncedComponent } from './demo/announced';

const meta: Meta<JuiSyncIndicatorComponent> = {
  title: 'UI Kit/General/SyncIndicator',
  component: JuiSyncIndicatorComponent,
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['synced', 'local', 'syncing', 'error'] satisfies JuiSyncState[],
    },
  },
};

export default meta;
type Story = StoryObj<JuiSyncIndicatorComponent>;

export const Synced: Story = {
  args: { state: 'synced', label: 'All changes saved' },
};

export const Local: Story = {
  args: { state: 'local', label: 'Saved locally' },
};

export const Syncing: Story = {
  args: { state: 'syncing', label: 'Saving…' },
};

export const Error: Story = {
  args: { state: 'error', label: 'Sync failed' },
};

export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:10px">
        <jui-sync-indicator state="synced" label="All changes saved"></jui-sync-indicator>
        <jui-sync-indicator state="local" label="Saved locally"></jui-sync-indicator>
        <jui-sync-indicator state="syncing" label="Saving…"></jui-sync-indicator>
        <jui-sync-indicator state="error" label="Sync failed"></jui-sync-indicator>
      </div>
    `,
  }),
};

export const DocsStates: Story = {
  ...demoStory(JuiDemoSyncIndicatorStatesComponent),
  name: 'Docs: States',
  tags: ['no-screenshot'],
};

export const DocsAnnounced: Story = {
  ...demoStory(JuiDemoSyncIndicatorAnnouncedComponent),
  name: 'Docs: Announced changes',
  tags: ['no-screenshot'],
};
