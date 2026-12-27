import { Meta, StoryObj } from '@storybook/angular';
import { JuiTagFilterComponent } from './tag-filter.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoTagFilterBasicComponent } from './demo/basic';

const meta: Meta<JuiTagFilterComponent> = {
  title: 'UI Kit/Forms/TagFilter',
  component: JuiTagFilterComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiTagFilterComponent>;

export const Default: Story = {
  args: {
    tags: ['Design', 'Backend', 'Frontend', 'Urgent', 'Research', 'Docs'],
    selected: [],
  },
};

export const WithSelection: Story = {
  args: {
    tags: ['Design', 'Backend', 'Frontend', 'Urgent', 'Research', 'Docs'],
    selected: ['Design', 'Urgent'],
  },
};

export const FewTags: Story = {
  args: {
    tags: ['Internal', 'External'],
    selected: ['Internal'],
  },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoTagFilterBasicComponent),
  name: 'Docs: Filtering a list',
  tags: ['no-screenshot'],
};
