import { Meta, StoryObj } from '@storybook/angular';
import { JuiTimerComponent, JuiTimerState, JuiTimerSize } from './timer.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoTimerStopwatchComponent } from './demo/stopwatch';

const meta: Meta<JuiTimerComponent> = {
  title: 'UI Kit/Data Display/Timer',
  component: JuiTimerComponent,
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'select',
      options: ['idle', 'running', 'paused', 'overtime'] satisfies JuiTimerState[],
    },
    size: {
      control: 'select',
      options: ['md', 'lg'] satisfies JuiTimerSize[],
    },
    minutes: { control: { type: 'number', min: 0, max: 120 } },
    seconds: { control: { type: 'number', min: 0, max: 59 } },
  },
};

export default meta;
type Story = StoryObj<JuiTimerComponent>;

export const Idle: Story = {
  args: { minutes: 0, seconds: 0, state: 'idle', size: 'md' },
};

export const Running: Story = {
  args: { minutes: 18, seconds: 14, caption: 'Focus', state: 'running', size: 'md' },
};

export const Paused: Story = {
  args: { minutes: 5, seconds: 0, caption: 'Break', state: 'paused', size: 'md' },
};

export const Overtime: Story = {
  args: { minutes: 25, seconds: 5, caption: 'Focus', state: 'overtime', size: 'md' },
};

export const Large: Story = {
  args: { minutes: 12, seconds: 30, caption: 'Standup', state: 'running', size: 'lg' },
};

export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:12px">
        <jui-timer [minutes]="0" [seconds]="0" state="idle"></jui-timer>
        <jui-timer [minutes]="23" [seconds]="45" caption="Focus" state="running"></jui-timer>
        <jui-timer [minutes]="5" [seconds]="0" caption="Break" state="paused"></jui-timer>
        <jui-timer [minutes]="27" [seconds]="11" caption="Focus" state="overtime"></jui-timer>
      </div>
    `,
  }),
};

// `demo/states.ts` has no story: its overtime pulse makes the axe contrast check depend on timing.
export const DocsStopwatch: Story = {
  ...demoStory(JuiDemoTimerStopwatchComponent),
  name: 'Docs: Stopwatch',
  tags: ['no-screenshot'],
};
