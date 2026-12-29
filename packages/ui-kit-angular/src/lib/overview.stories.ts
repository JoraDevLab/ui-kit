import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiSidebarComponent, JuiNavSection } from './components/layout/sidebar/sidebar.component';
import { JuiTopbarComponent } from './components/layout/topbar/topbar.component';
import { JuiStatCardComponent } from './components/molecules/stat-card/stat-card.component';
import { JuiListCardComponent } from './components/molecules/list-card/list-card.component';
import { JuiAvatarItemComponent } from './components/molecules/avatar-item/avatar-item.component';
import { JuiEmptyStateComponent } from './components/molecules/empty-state/empty-state.component';
import { JuiToastComponent } from './components/molecules/toast/toast.component';
import { JuiButtonComponent } from './components/atoms/button/button.component';
import { JuiChipComponent } from './components/atoms/chip/chip.component';

/** The components together on a realistic screen; the data is fictional. */
const meta: Meta = {
  title: 'UI Kit/Overview',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A screen composed only of kit components.',
      },
    },
  },
  decorators: [
    moduleMetadata({
      imports: [
        JuiSidebarComponent,
        JuiTopbarComponent,
        JuiStatCardComponent,
        JuiListCardComponent,
        JuiAvatarItemComponent,
        JuiEmptyStateComponent,
        JuiToastComponent,
        JuiButtonComponent,
        JuiChipComponent,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

const NAV_SECTIONS: JuiNavSection[] = [
  {
    title: 'Main',
    links: [
      { label: 'Dashboard', href: '#/dashboard', icon: '🏠' },
      { label: 'Projects', href: '#/projects', icon: '📊' },
      { label: 'Members', href: '#/members', icon: '👥' },
    ],
  },
  {
    title: 'Manage',
    links: [
      { label: 'Schedule', href: '#/schedule', icon: '📅' },
      { label: 'Reports', href: '#/reports', icon: '📈' },
    ],
  },
  {
    title: 'Settings',
    links: [{ label: 'Preferences', href: '#/settings', icon: '⚙️' }],
  },
];

const SHELL_STYLE = 'display:flex;height:760px;background:var(--jui-c-bg);color:var(--jui-c-text-primary)';
const MAIN_STYLE = 'flex:1;display:flex;flex-direction:column;min-width:0;overflow:auto';
const CONTENT_STYLE = 'padding:20px;display:flex;flex-direction:column;gap:20px';
const SECTION_TITLE_STYLE = 'font-size:var(--jui-s-sm);font-weight:600;color:var(--jui-c-text-secondary);margin:0';

/** Navigation, header, KPIs, projects and members; switch the theme in the toolbar. */
export const Dashboard: Story = {
  render: () => ({
    props: { sections: NAV_SECTIONS },
    template: `
      <div style="${SHELL_STYLE}">
        <jui-sidebar
          brandName="Acme"
          brandIcon="⚡"
          brandVersion="v2.4"
          [sections]="sections"
          activeHref="#/projects"
        ></jui-sidebar>

        <div style="${MAIN_STYLE}">
          <jui-topbar title="Projects" subtitle="12 active · 4 archived"></jui-topbar>

          <div style="${CONTENT_STYLE}">
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
              <jui-stat-card icon="📊" label="Tasks" value="248" sub="32 this week"></jui-stat-card>
              <jui-stat-card icon="✅" label="Completion" value="68%" delta="+5%" deltaDirection="up"></jui-stat-card>
              <jui-stat-card icon="👥" label="Members" value="16" sub="8 active"></jui-stat-card>
              <jui-stat-card icon="🚀" label="Points" value="1 240" variant="hero" [gradientText]="true"></jui-stat-card>
            </div>

            <div style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:20px;align-items:start">
              <div style="display:flex;flex-direction:column;gap:10px;min-width:0">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
                  <p style="${SECTION_TITLE_STYLE}">Active projects</p>
                  <button juiButton variant="hero" size="sm">+ New project</button>
                </div>

                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button juiChip [active]="true">All</button>
                  <button juiChip>Design</button>
                  <button juiChip>Engineering</button>
                  <button juiChip>Marketing</button>
                </div>

                <jui-list-card
                  icon="📁"
                  iconBg="linear-gradient(135deg,#a855f7,#7c3aed)"
                  name="Website Redesign"
                  meta="Kanban board · 16 tasks"
                  badgeText="Active"
                  badgeVariant="success"
                  [progressValue]="60"
                  progressLabel="6 / 10 tasks completed"
                  progressDetail="60%"
                ></jui-list-card>

                <jui-list-card
                  icon="🚀"
                  iconBg="linear-gradient(135deg,#10b981,#059669)"
                  name="Mobile App v2"
                  meta="Scrum sprint · 6 tasks"
                  badgeText="Draft"
                  badgeVariant="neutral"
                ></jui-list-card>

                <jui-list-card
                  icon="📊"
                  iconBg="linear-gradient(135deg,#f59e0b,#d97706)"
                  name="Enterprise Data Migration Program 2025"
                  meta="Timeline · 48 tasks · owned by Platform"
                  badgeText="At risk"
                  badgeVariant="warning"
                  secondaryBadgeText="🔒 Private"
                  secondaryBadgeVariant="brand"
                  [progressValue]="35"
                  progressLabel="17 / 48 tasks completed"
                  progressDetail="35%"
                  progressVariant="warning"
                ></jui-list-card>

                <jui-list-card
                  icon="🎨"
                  iconBg="linear-gradient(135deg,#f97316,#ea580c)"
                  name="Design System"
                  meta="Kanban board · 32 tasks"
                  badgeText="Finished"
                  badgeVariant="info"
                  [progressValue]="100"
                  progressLabel="All tasks completed"
                  progressDetail="100%"
                  progressVariant="success"
                ></jui-list-card>
              </div>

              <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
                <div style="display:flex;flex-direction:column;gap:10px">
                  <p style="${SECTION_TITLE_STYLE}">Members</p>
                  <jui-avatar-item
                    name="Ada Lovelace"
                    initials="AL"
                    avatarGradient="linear-gradient(135deg,#a855f7,#7c3aed)"
                    meta="Engineering"
                    [tags]="['Owner']"
                  ></jui-avatar-item>
                  <jui-avatar-item
                    name="Grace Hopper"
                    initials="GH"
                    avatarGradient="linear-gradient(135deg,#e11d48,#be123c)"
                    meta="Engineering"
                    [tags]="['Admin']"
                  ></jui-avatar-item>
                  <jui-avatar-item
                    name="Alan Turing"
                    initials="AT"
                    avatarGradient="linear-gradient(135deg,#f97316,#ea580c)"
                    meta="Research"
                  ></jui-avatar-item>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px">
                  <p style="${SECTION_TITLE_STYLE}">Notifications</p>
                  <jui-toast
                    type="success"
                    title="Member added"
                    description="Acme Corp has been added to the workspace."
                  ></jui-toast>
                  <jui-toast
                    type="warning"
                    title="Incomplete form"
                    description="Not all fields are filled. Continue anyway?"
                  ></jui-toast>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

/** The same shell, empty. */
export const EmptyDashboard: Story = {
  render: () => ({
    props: { sections: NAV_SECTIONS },
    template: `
      <div style="${SHELL_STYLE}">
        <jui-sidebar
          brandName="Acme"
          brandIcon="⚡"
          brandVersion="v2.4"
          [sections]="sections"
          activeHref="#/projects"
        ></jui-sidebar>

        <div style="${MAIN_STYLE}">
          <jui-topbar title="Projects" subtitle=""></jui-topbar>
          <div style="${CONTENT_STYLE};flex:1;justify-content:center">
            <jui-empty-state
              icon="📊"
              title="No projects"
              description="Create your first project to get started."
            >
              <button juiButton variant="hero" style="margin-top:12px">+ New project</button>
            </jui-empty-state>
          </div>
        </div>
      </div>
    `,
  }),
};
