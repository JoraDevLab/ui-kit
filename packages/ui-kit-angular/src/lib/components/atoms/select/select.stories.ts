import { Meta, StoryObj } from '@storybook/angular';
import { JuiSelectComponent } from './select.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSelectBasicComponent } from './demo/basic';
import { JuiDemoSelectReactiveFormComponent } from './demo/reactive-form';

const CATEGORY_OPTIONS = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'research', label: 'Research' },
];

const meta: Meta<JuiSelectComponent> = {
  title: 'UI Kit/Forms/Select',
  component: JuiSelectComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label shown above the select' },
    placeholder: { control: 'text', description: 'Placeholder option text' },
  },
  render: (args) => ({
    props: { ...args, options: CATEGORY_OPTIONS },
    template: `
      <jui-select
        [label]="label"
        [placeholder]="placeholder"
        [options]="options"
        style="max-width:280px;display:block"
      ></jui-select>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiSelectComponent>;

export const Default: Story = {
  args: {
    label: 'Category',
    placeholder: 'Choose a category…',
  },
};

export const WithOptions: Story = {
  render: () => ({
    props: {
      options: [
        { value: 'kanban', label: 'Kanban board' },
        { value: 'scrum', label: 'Scrum sprint' },
        { value: 'timeline', label: 'Timeline' },
        { value: 'list', label: 'Simple list' },
      ],
    },
    template: `
      <jui-select
        label="Project layout"
        placeholder="Select layout…"
        [options]="options"
        style="max-width:280px;display:block"
      ></jui-select>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoSelectBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsReactiveForm: Story = {
  ...demoStory(JuiDemoSelectReactiveFormComponent),
  name: 'Docs: Reactive forms',
  tags: ['no-screenshot'],
};
