import { Meta, StoryObj } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { JuiInputComponent } from './input.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoInputBasicComponent } from './demo/basic';
import { JuiDemoInputValidationComponent } from './demo/validation';
import { JuiDemoInputClearableComponent } from './demo/clearable';

const meta: Meta<JuiInputComponent> = {
  title: 'UI Kit/Forms/Input',
  component: JuiInputComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Label shown above the input' },
    placeholder: { control: 'text', description: 'Placeholder text' },
    icon: { control: 'text', description: 'Leading icon: a text glyph, or a value from juiMask()/juiSvg()' },
    type: {
      control: 'select',
      options: ['text', 'number', 'email', 'password', 'search'],
      description: 'HTML input type',
    },
    error: { control: 'boolean', description: 'Error state' },
    clearable: { control: 'boolean', description: 'Clear button while the field has a value' },
  },
  render: (args) => ({
    props: args,
    template: `
      <jui-input
        [label]="label"
        [placeholder]="placeholder"
        [icon]="icon"
        [type]="type"
        [error]="error"
        [clearable]="clearable"
        style="max-width:340px;display:block"
      ></jui-input>
    `,
  }),
};

export default meta;
type Story = StoryObj<JuiInputComponent>;

export const Default: Story = {
  args: {
    label: 'Workspace name',
    placeholder: 'Enter workspace name…',
    icon: '',
    type: 'text',
    error: false,
  },
};

export const WithIcon: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search projects…',
    icon: '🔍',
    type: 'text',
    error: false,
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'user@example.com',
    icon: '✉️',
    type: 'email',
    error: true,
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    placeholder: '••••••••',
    icon: '🔒',
    type: 'password',
    error: false,
  },
};

export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:340px">
        <jui-input label="Default" placeholder="Enter value…"></jui-input>
        <jui-input label="With icon" placeholder="Search…" icon="🔍"></jui-input>
        <jui-input label="Error state" placeholder="Invalid value" [error]="true"></jui-input>
        <jui-input label="Password" placeholder="••••••••" type="password"></jui-input>
      </div>
    `,
  }),
};

// A filled field shows the clear button, an empty one hides it.
export const Clearable: Story = {
  render: () => ({
    moduleMetadata: { imports: [FormsModule] },
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:340px">
        <jui-input type="search" icon="🔍" ariaLabel="Search projects" [clearable]="true" ngModel="Apollo"></jui-input>
        <jui-input label="Text" [clearable]="true" ngModel="A long value that runs under the clear button of the field"></jui-input>
        <jui-input type="search" ariaLabel="Search projects" placeholder="Empty: no button" [clearable]="true"></jui-input>
      </div>
    `,
  }),
};

export const DocsBasic: Story = {
  ...demoStory(JuiDemoInputBasicComponent),
  name: 'Docs: Basic',
  tags: ['no-screenshot'],
};

export const DocsValidation: Story = {
  ...demoStory(JuiDemoInputValidationComponent),
  name: 'Docs: Validation message',
  tags: ['no-screenshot'],
};

export const DocsClearable: Story = {
  ...demoStory(JuiDemoInputClearableComponent),
  name: 'Docs: Clearable search',
  tags: ['no-screenshot'],
};
