import { ChangeDetectionStrategy, Component, ElementRef, inject, input, OnInit } from '@angular/core';
import { Meta, StoryObj } from '@storybook/angular';

/** Renders a kit fixture from prose/fixtures/ verbatim (the kit's own file, so plain innerHTML). */
@Component({
  selector: 'jui-story-fixture',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class StoryFixtureComponent implements OnInit {
  readonly src = input.required<string>();
  private readonly host = inject(ElementRef<HTMLElement>);

  async ngOnInit(): Promise<void> {
    const response = await fetch(this.src());
    this.host.nativeElement.innerHTML = await response.text();
  }
}

const meta: Meta<StoryFixtureComponent> = {
  title: 'UI Kit/Prose/Prose',
  component: StoryFixtureComponent,
};

export default meta;
type Story = StoryObj<StoryFixtureComponent>;

/** fixtures/kitchen-sink.html: every CommonMark + GFM element, admonitions, a
 *  `.jui-btn` inside prose and a `.jui-not-prose` block. */
export const KitchenSink: Story = {
  args: { src: 'prose-fixtures/kitchen-sink.html' },
  render: (args) => ({
    props: args,
    template: `<div style="padding:24px;max-width:760px"><jui-story-fixture [src]="src" /></div>`,
  }),
};

/** The four admonition types outside `.jui-prose`: the component stands on its own. */
export const Admonitions: Story = {
  render: () => ({
    template: `
      <div style="display:grid;gap:12px;max-width:520px;padding:24px">
        <jui-story-fixture src="prose-fixtures/admonition-note.html" />
        <jui-story-fixture src="prose-fixtures/admonition-tip.html" />
        <jui-story-fixture src="prose-fixtures/admonition-caution.html" />
        <jui-story-fixture src="prose-fixtures/admonition-danger.html" />
      </div>
    `,
    moduleMetadata: { imports: [StoryFixtureComponent] },
  }),
};
