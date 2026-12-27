import { Meta, StoryObj } from '@storybook/angular';
import { JuiAvatarItemComponent } from './avatar-item.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoAvatarItemRankingComponent } from './demo/ranking';

const meta: Meta<JuiAvatarItemComponent> = {
  title: 'UI Kit/Data Display/AvatarItem',
  component: JuiAvatarItemComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<JuiAvatarItemComponent>;

export const Default: Story = {
  args: {
    name: 'Ada Lovelace',
    initials: 'AL',
    avatarGradient: 'linear-gradient(135deg, #a855f7, #7c3aed)',
    meta: 'Engineering',
    tags: ['Owner', 'Admin'],
  },
};

export const WithRank: Story = {
  args: {
    name: 'Grace Hopper',
    initials: 'GH',
    avatarGradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    meta: 'Engineering',
    rank: 1,
    tags: ['Editor'],
  },
};

export const NoTags: Story = {
  args: {
    name: 'Alan Turing',
    initials: 'AT',
    avatarGradient: 'linear-gradient(135deg, #f97316, #ea580c)',
  },
};

export const List: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:2px;max-width:320px">
        <jui-avatar-item name="Ada Lovelace" initials="AL" avatarGradient="linear-gradient(135deg,#a855f7,#7c3aed)" meta="Engineering" [rank]="1"></jui-avatar-item>
        <jui-avatar-item name="Grace Hopper" initials="GH" avatarGradient="linear-gradient(135deg,#e11d48,#be123c)" meta="Engineering" [rank]="2"></jui-avatar-item>
        <jui-avatar-item name="Alan Turing" initials="AT" avatarGradient="linear-gradient(135deg,#f97316,#ea580c)" meta="Research" [rank]="3"></jui-avatar-item>
      </div>
    `,
  }),
};

export const DocsRanking: Story = {
  ...demoStory(JuiDemoAvatarItemRankingComponent),
  name: 'Docs: Ranked list',
  tags: ['no-screenshot'],
};
