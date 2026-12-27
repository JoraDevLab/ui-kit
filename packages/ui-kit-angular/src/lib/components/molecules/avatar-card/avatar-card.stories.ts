import { Meta, StoryObj } from '@storybook/angular';
import {
  JuiAvatarCardComponent,
  JuiAvatarCardMode,
  JuiAvatarCardLayout,
  JuiAvatarContent,
} from './avatar-card.component';
import { demoStory } from '../../../../../.storybook/demo-story';
import { JuiDemoAvatarCardSelectableComponent } from './demo/selectable';
import { JuiDemoAvatarCardCardsComponent } from './demo/cards';
import { JuiDemoAvatarCardSlotsComponent } from './demo/slots';

const meta: Meta<JuiAvatarCardComponent> = {
  title: 'UI Kit/Data Display/AvatarCard',
  component: JuiAvatarCardComponent,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['editable', 'removable', 'selectable'] satisfies JuiAvatarCardMode[],
    },
    layout: {
      control: 'select',
      options: ['auto', 'list', 'card'] satisfies JuiAvatarCardLayout[],
    },
    avatarContent: {
      control: 'select',
      options: ['initials', 'media', 'initials-badge'] satisfies JuiAvatarContent[],
    },
  },
};

export default meta;
type Story = StoryObj<JuiAvatarCardComponent>;

/** Inline SVG artwork for the slot stories. */
const MEDIA_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 9">
       <rect width="12" height="9" fill="#0ea5e9"/>
       <circle cx="4.5" cy="4.5" r="2.5" fill="#facc15"/>
       <path d="M8 2l3 5H5z" fill="#a855f7"/>
     </svg>`,
  );

const MEDIA_STYLE = `background:url('${MEDIA_SVG}') center/cover;width:100%;height:100%;display:block`;

export const Default: Story = {
  args: {
    name: 'Ada Lovelace',
    initials: 'AL',
    avatarGradient: 'linear-gradient(135deg, #a855f7, #7c3aed)',
    shortName: 'ADA',
    tags: ['Owner', 'Admin'],
    mode: 'editable',
    layout: 'list',
  },
};

export const AsCard: Story = {
  args: {
    ...Default.args,
    layout: 'card',
  },
};

export const Removable: Story = {
  args: {
    name: 'Grace Hopper',
    initials: 'GH',
    avatarGradient: 'linear-gradient(135deg, #e11d48, #be123c)',
    shortName: 'GRH',
    tags: ['Editor'],
    mode: 'removable',
    layout: 'list',
  },
};

export const SelectableUnchecked: Story = {
  args: {
    name: 'Alan Turing',
    initials: 'AT',
    avatarGradient: 'linear-gradient(135deg, #f97316, #ea580c)',
    shortName: 'ALT',
    mode: 'selectable',
    layout: 'list',
    checked: false,
  },
};

export const SelectableChecked: Story = {
  args: {
    ...SelectableUnchecked.args,
    checked: true,
  },
};

/** `avatarContent: 'media'`: the `#avatarMedia` template fills the avatar. */
export const MediaSlot: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:6px;max-width:360px">
        <jui-avatar-card name="Ada Lovelace" initials="AL" shortName="ADA" layout="list" avatarContent="media">
          <ng-template #avatarMedia><span style="${MEDIA_STYLE}"></span></ng-template>
        </jui-avatar-card>
        <jui-avatar-card name="Ada Lovelace" initials="AL" shortName="ADA" layout="card" avatarContent="media">
          <ng-template #avatarMedia><span style="${MEDIA_STYLE}"></span></ng-template>
        </jui-avatar-card>
      </div>
    `,
  }),
};

/** `avatarContent: 'initials-badge'`: initials plus the `#avatarBadge` template in the corner. */
export const BadgeSlot: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:6px;max-width:360px">
        <jui-avatar-card name="Grace Hopper" initials="GH" shortName="GRH" layout="list" avatarContent="initials-badge">
          <ng-template #avatarBadge><span style="${MEDIA_STYLE}"></span></ng-template>
        </jui-avatar-card>
        <jui-avatar-card name="Grace Hopper" initials="GH" shortName="GRH" layout="card" avatarContent="initials-badge">
          <ng-template #avatarBadge><span style="${MEDIA_STYLE}"></span></ng-template>
        </jui-avatar-card>
      </div>
    `,
  }),
};

export const CardGrid: Story = {
  render: () => ({
    template: `
      <div style="display:grid;grid-template-columns:repeat(3,200px);gap:12px">
        <jui-avatar-card name="Ada Lovelace" initials="AL" avatarGradient="linear-gradient(135deg,#a855f7,#7c3aed)" shortName="ADA" [tags]="['Owner']" mode="editable" layout="card"></jui-avatar-card>
        <jui-avatar-card name="Grace Hopper" initials="GH" avatarGradient="linear-gradient(135deg,#e11d48,#be123c)" shortName="GRH" [tags]="['Editor','Admin']" mode="editable" layout="card"></jui-avatar-card>
        <jui-avatar-card name="Alan Turing" initials="AT" avatarGradient="linear-gradient(135deg,#f97316,#ea580c)" shortName="ALT" [tags]="['Viewer']" mode="editable" layout="card"></jui-avatar-card>
      </div>
    `,
  }),
};

export const ListStack: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:6px;max-width:360px">
        <jui-avatar-card name="Ada Lovelace" initials="AL" avatarGradient="linear-gradient(135deg,#a855f7,#7c3aed)" shortName="ADA" [tags]="['Owner']" mode="editable" layout="list"></jui-avatar-card>
        <jui-avatar-card name="Grace Hopper" initials="GH" avatarGradient="linear-gradient(135deg,#e11d48,#be123c)" shortName="GRH" [tags]="['Editor','Admin']" mode="removable" layout="list"></jui-avatar-card>
        <jui-avatar-card name="Alan Turing" initials="AT" avatarGradient="linear-gradient(135deg,#f97316,#ea580c)" shortName="ALT" mode="selectable" layout="list" [checked]="true"></jui-avatar-card>
      </div>
    `,
  }),
};

export const DocsSelectable: Story = {
  ...demoStory(JuiDemoAvatarCardSelectableComponent),
  name: 'Docs: Selectable',
  tags: ['no-screenshot'],
};

export const DocsCards: Story = {
  ...demoStory(JuiDemoAvatarCardCardsComponent),
  name: 'Docs: Editable cards',
  tags: ['no-screenshot'],
};

export const DocsSlots: Story = {
  ...demoStory(JuiDemoAvatarCardSlotsComponent),
  name: 'Docs: Avatar slots',
  tags: ['no-screenshot'],
};
