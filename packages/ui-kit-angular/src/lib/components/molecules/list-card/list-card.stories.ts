import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiListCardComponent } from './list-card.component';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiBadgeVariant } from '../../atoms/badge/badge.component';
import { JuiProgressVariant } from '../progress/progress.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoListCardBasicComponent } from './demo/basic';
import { JuiDemoListCardBadgesComponent } from './demo/badges';

const meta: Meta<JuiListCardComponent> = {
  title: 'UI Kit/Data Display/ListCard',
  component: JuiListCardComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [JuiIconComponent] })],
  argTypes: {
    iconColor: {
      control: 'text',
      description: 'Glyph colour on the icon plate (line icons only; emoji ignore it). Empty inherits the text colour.',
    },
    badgeVariant: {
      control: 'select',
      options: ['success', 'warning', 'danger', 'info', 'brand', 'hero', 'neutral'] satisfies JuiBadgeVariant[],
    },
    secondaryBadgeVariant: {
      control: 'select',
      options: ['success', 'warning', 'danger', 'info', 'brand', 'hero', 'neutral'] satisfies JuiBadgeVariant[],
    },
    progressVariant: {
      control: 'select',
      options: ['hero', 'support', 'success', 'warning', 'danger'] satisfies JuiProgressVariant[],
    },
  },
};

export default meta;
type Story = StoryObj<JuiListCardComponent>;

export const Default: Story = {
  args: {
    icon: '📁',
    iconBg: 'linear-gradient(135deg, #a855f7, #7c3aed)',
    name: 'Website Redesign',
    meta: 'Kanban board · 16 tasks',
    badgeText: 'Active',
    badgeVariant: 'success',
  },
};

export const WithProgress: Story = {
  args: {
    icon: '🎨',
    iconBg: 'linear-gradient(135deg, #f97316, #ea580c)',
    name: 'Marketing Site',
    meta: 'Timeline · 8 tasks',
    badgeText: 'Active',
    badgeVariant: 'success',
    progressValue: 60,
    progressLabel: '6 / 10 tasks',
    progressDetail: '60%',
    progressVariant: 'hero',
  },
};

export const Draft: Story = {
  args: {
    icon: '🚀',
    iconBg: 'linear-gradient(135deg, #10b981, #059669)',
    name: 'Mobile App v2',
    meta: 'Scrum sprint · 6 tasks',
    badgeText: 'Draft',
    badgeVariant: 'neutral',
  },
};

export const Finished: Story = {
  args: {
    icon: '📊',
    iconBg: 'linear-gradient(135deg, #f59e0b, #d97706)',
    name: 'Design System',
    meta: 'Kanban board · 32 tasks',
    badgeText: 'Finished',
    badgeVariant: 'info',
    progressValue: 100,
    progressLabel: 'All tasks completed',
    progressDetail: '100%',
    progressVariant: 'success',
  },
};

export const WithSecondaryBadge: Story = {
  args: {
    icon: '📁',
    iconBg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    name: 'Mobile app',
    meta: 'Kanban board · 8 tasks',
    badgeText: 'Active',
    badgeVariant: 'success',
    secondaryBadgeText: '📌 Pinned',
    secondaryBadgeVariant: 'brand',
  },
};

/** The badge icon is a content slot, so any icon source works. */
export const WithBadgeIcon: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:8px;max-width:480px">
        <jui-list-card icon="📊" name="Acme Platform" meta="Timeline · 48 tasks" badgeText="Live" badgeVariant="brand">
          <ng-template #badgeIcon><jui-icon value="🌍" /></ng-template>
        </jui-list-card>
        <jui-list-card icon="📁" name="Sandbox" meta="Kanban · 8 tasks" badgeText="Demo" badgeVariant="neutral">
          <ng-template #badgeIcon><jui-icon value="🧪" /></ng-template>
        </jui-list-card>
      </div>
    `,
  }),
};

export const List: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:8px;max-width:480px">
        <jui-list-card icon="📁" iconBg="linear-gradient(135deg,#a855f7,#7c3aed)" name="Website Redesign" meta="Kanban · 16 tasks" badgeText="Active" badgeVariant="success" [progressValue]="60" progressLabel="6/10 tasks" progressDetail="60%"></jui-list-card>
        <jui-list-card icon="🎨" iconBg="linear-gradient(135deg,#f97316,#ea580c)" name="Marketing Site" meta="Timeline · 8 tasks" badgeText="Draft" badgeVariant="neutral"></jui-list-card>
        <jui-list-card icon="📊" iconBg="linear-gradient(135deg,#f59e0b,#d97706)" name="Design System" meta="Kanban · 32 tasks" badgeText="Finished" badgeVariant="info" [progressValue]="100" progressLabel="All done" progressDetail="100%" progressVariant="success"></jui-list-card>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoListCardBasicComponent),
  name: 'Docs: Clickable list',
  tags: ['no-screenshot'],
};

export const DocsBadges: Story = {
  ...demoStory(JuiDemoListCardBadgesComponent),
  name: 'Docs: Two badges and an accent',
  tags: ['no-screenshot'],
};
