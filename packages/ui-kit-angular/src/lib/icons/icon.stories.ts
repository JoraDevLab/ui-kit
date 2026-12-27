import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { JuiIconComponent } from './icon.component';
import { JUI_DEFAULT_ICONS } from './icon.tokens';
import { juiImage, juiMask, juiSprite, juiSvg } from './icon.types';
import { demoStory } from '../../../.storybook/demo-story';
import { JuiDemoIconRolesComponent } from './demo/roles';
import { JuiDemoIconValuesComponent } from './demo/values';
import { JuiDemoIconOverrideComponent } from './demo/override';

const meta: Meta<JuiIconComponent> = {
  title: 'UI Kit/Foundations/Icon',
  component: JuiIconComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [JuiIconComponent] })],
};

export default meta;
type Story = StoryObj<JuiIconComponent>;

/** Every icon role. The "Icons" toolbar control swaps in an icon pack via `provideJuiIcons`. */
export const Roles: Story = {
  render: () => ({
    props: { roles: Object.keys(JUI_DEFAULT_ICONS), defaults: JUI_DEFAULT_ICONS },
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px">
        @for (role of roles; track role) {
          <div style="display:flex;align-items:center;gap:10px;font-size:20px">
            <jui-icon [name]="role" />
            <div style="display:flex;flex-direction:column;line-height:1.3">
              <code style="font-size:13px">{{ role }}</code>
              <small style="font-size:11px;opacity:.6">default {{ defaults[role] }}</small>
            </div>
          </div>
        }
      </div>
    `,
  }),
};

/** Sizing follows the surrounding text, or `--jui-icon-size` when set explicitly. */
export const Sizing: Story = {
  tags: ['matrix'],
  render: () => ({
    template: `
      <div style="display:flex;align-items:center;gap:20px">
        <span style="font-size:14px">14px <jui-icon name="success" /></span>
        <span style="font-size:24px">24px <jui-icon name="success" /></span>
        <span style="font-size:40px">40px <jui-icon name="success" /></span>
        <jui-icon name="success" style="--jui-icon-size:64px" />
      </div>
    `,
  }),
};

/** Mask icons are painted with `currentColor` and follow state colours. */
export const Colour: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:20px;font-size:28px">
        <jui-icon name="success" style="color:var(--jui-c-success)" />
        <jui-icon name="warning" style="color:var(--jui-c-warning)" />
        <jui-icon name="error" style="color:var(--jui-c-danger)" />
        <jui-icon name="info" style="color:var(--jui-c-info)" />
      </div>
    `,
  }),
};

/** Glyphs from data are passed as values; a plain string is always text, never markup. */
export const ValuesFromHost: Story = {
  tags: ['matrix'],
  render: () => ({
    props: {
      emoji: '🚀',
      svg: juiSvg(
        `<svg viewBox="0 0 24 24"><path fill="#e11d48" d="M12 21s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/></svg>`,
      ),
      sprite: juiSprite('#missing-sprite'),
    },
    template: `
      <div style="display:flex;align-items:center;gap:24px;font-size:28px">
        <jui-icon [value]="emoji" />
        <jui-icon [value]="svg" />
        <jui-icon value="<svg onload='alert(1)'>" />
      </div>
      <p style="font-size:13px;opacity:.7;margin-top:12px">
        Left: emoji string. Middle: <code>juiSvg()</code>, multi-colour, opted in by the app.
        Right: the same markup passed as a bare input, rendered as text.
      </p>
    `,
  }),
};

/** `juiImage()` renders full-colour artwork as `<img>`; a mask would flatten it. */
export const ImageIcon: Story = {
  render: () => ({
    props: {
      image: juiImage(
        `data:image/svg+xml,${encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#2563eb"/><circle cx="12" cy="12" r="5" fill="#f5b301"/></svg>',
        )}`,
      ),
    },
    template: `<jui-icon [value]="image" style="--jui-icon-size:48px" />`,
  }),
};

/** Plain markup without Angular: a mask icon and a text glyph. */
export const MaskAndText: Story = {
  tags: ['matrix'],
  render: () => ({
    props: {
      star: juiMask(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.3 4.6 1.6 7.3L12 17.8 5.7 21.5l1.6-7.3L2 9.6 9 9z"/></svg>',
      ),
    },
    template: `
      <div style="display:flex;align-items:center;gap:20px;font-size:28px">
        <jui-icon [value]="star" />
        <span style="color:var(--jui-c-brand)"><jui-icon [value]="star" /></span>
        <jui-icon [value]="star" style="--jui-icon-size:16px" />
        <jui-icon value="📁" />
        <jui-icon value="🚀" label="Shipped" />
      </div>
    `,
  }),
};

export const DocsRoles: Story = {
  ...demoStory(JuiDemoIconRolesComponent),
  name: 'Docs: Roles',
  tags: ['no-screenshot'],
};

export const DocsValues: Story = {
  ...demoStory(JuiDemoIconValuesComponent),
  name: 'Docs: Value kinds',
  tags: ['no-screenshot'],
};

export const DocsOverride: Story = {
  ...demoStory(JuiDemoIconOverrideComponent),
  name: 'Docs: Local icon set',
  tags: ['no-screenshot'],
};
