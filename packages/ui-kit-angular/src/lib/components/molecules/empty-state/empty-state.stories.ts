import { Meta, StoryObj } from '@storybook/angular';
import { JuiEmptyStateComponent } from './empty-state.component';
import { JuiButtonComponent } from '../../atoms/button/button.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoEmptyStateSearchComponent } from './demo/search';

const meta: Meta<JuiEmptyStateComponent> = {
  title: 'UI Kit/Feedback/EmptyState',
  component: JuiEmptyStateComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiEmptyStateComponent>;

export const Default: Story = {
  args: {
    icon: '📭',
    title: 'Nothing here yet',
    description: 'Create your first item to get started.',
  },
};

export const NoItems: Story = {
  args: {
    icon: '👥',
    title: 'No members yet',
    description: 'Add members to your workspace to reuse them across projects.',
  },
};

export const SearchEmpty: Story = {
  args: {
    icon: '🔍',
    title: 'No results found',
    description: 'Try adjusting your search or filters.',
  },
};

export const WithAction: Story = {
  render: () => ({
    moduleMetadata: { imports: [JuiButtonComponent] },
    template: `
      <jui-empty-state icon="📊" title="No projects" description="Create your first project to get started.">
        <button juiButton size="sm">New project</button>
      </jui-empty-state>
    `,
  }),
};

export const DocsSearch: Story = {
  ...demoStory(JuiDemoEmptyStateSearchComponent),
  name: 'Docs: No results',
  tags: ['no-screenshot'],
};
