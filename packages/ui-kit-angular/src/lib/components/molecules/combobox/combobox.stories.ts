import { Meta, StoryObj } from '@storybook/angular';
import { JuiComboboxComponent } from './combobox.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoComboboxBasicComponent } from './demo/basic';
import { JuiDemoComboboxOptionPrefixComponent } from './demo/option-prefix';

const FRUIT = [
  { value: 'apple', label: 'Apple' },
  { value: 'apricot', label: 'Apricot' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' },
  { value: 'kiwi', label: 'Kiwi', keywords: ['Chinese gooseberry'] },
  { value: 'lemon', label: 'Lemon' },
  { value: 'mango', label: 'Mango' },
];

const meta: Meta<JuiComboboxComponent> = {
  title: 'UI Kit/Forms/Combobox',
  component: JuiComboboxComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label shown above the field' },
    placeholder: { control: 'text', description: 'Shown while nothing is picked' },
    emptyText: { control: 'text', description: 'Shown when no option matches' },
  },
  render: (args) => ({
    props: { ...args, options: FRUIT },
    template: `
      <jui-combobox
        [label]="label"
        [placeholder]="placeholder"
        [emptyText]="emptyText"
        [options]="options"
        style="max-width:280px;display:block"
      ></jui-combobox>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiComboboxComponent>;

export const Default: Story = {
  args: {
    label: 'Fruit',
    placeholder: 'Choose a fruit…',
    emptyText: 'No matches',
  },
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoComboboxBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsOptionPrefix: Story = {
  ...demoStory(JuiDemoComboboxOptionPrefixComponent),
  name: 'Docs: Markup before each option',
  tags: ['no-screenshot'],
};
