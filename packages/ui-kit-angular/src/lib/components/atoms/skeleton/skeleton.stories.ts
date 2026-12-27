import { Meta, StoryObj } from '@storybook/angular';
import { JuiSkeletonComponent, JuiSkeletonType } from './skeleton.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoSkeletonShapesComponent } from './demo/shapes';
import { JuiDemoSkeletonLoadingComponent } from './demo/loading';

const meta: Meta<JuiSkeletonComponent> = {
  title: 'UI Kit/General/Skeleton',
  component: JuiSkeletonComponent,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'title', 'circle', 'card', 'badge'] satisfies JuiSkeletonType[],
      description: 'Shape preset',
    },
    width: {
      control: 'text',
      description: 'CSS width (e.g. 100%, 200px)',
    },
    height: {
      control: 'text',
      description: 'CSS height override',
    },
  },
};

export default meta;
type Story = StoryObj<JuiSkeletonComponent>;

export const Text: Story = {
  args: { type: 'text', width: '200px' },
};

export const Title: Story = {
  args: { type: 'title', width: '140px' },
};

export const Circle: Story = {
  args: { type: 'circle', width: '48px', height: '48px' },
};

export const Card: Story = {
  args: { type: 'card', width: '280px', height: '120px' },
};

export const ContentBlock: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:10px;max-width:320px">
        <div style="display:flex;align-items:center;gap:12px">
          <jui-skeleton type="circle" width="48px" height="48px"></jui-skeleton>
          <div style="flex:1;display:flex;flex-direction:column;gap:6px">
            <jui-skeleton type="title" width="60%"></jui-skeleton>
            <jui-skeleton type="text" width="80%"></jui-skeleton>
          </div>
        </div>
        <jui-skeleton type="card" width="100%" height="100px"></jui-skeleton>
        <jui-skeleton type="text" width="90%"></jui-skeleton>
        <jui-skeleton type="text" width="75%"></jui-skeleton>
      </div>
    `,
  }),
};

export const DocsShapes: Story = {
  ...demoStory(JuiDemoSkeletonShapesComponent),
  name: 'Docs: Shapes',
  tags: ['no-screenshot'],
};

export const DocsLoading: Story = {
  ...demoStory(JuiDemoSkeletonLoadingComponent),
  name: 'Docs: Loading block',
  tags: ['no-screenshot'],
};
