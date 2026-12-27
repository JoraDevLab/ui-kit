import { Component, ChangeDetectionStrategy, input, linkedSignal, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

let expandableUid = 0;

@Component({
  selector: 'jui-expandable',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: {
    class: 'jui-expandable',
    '[class.jui-expandable--open]': 'isOpen()',
  },
  template: `
    <button
      [id]="triggerId"
      class="jui-expandable__trigger"
      type="button"
      (click)="toggle()"
      [attr.aria-expanded]="isOpen()"
      [attr.aria-controls]="contentId"
    >
      <span class="jui-expandable__label">
        @if (labelTemplate()) {
          <ng-container *ngTemplateOutlet="labelTemplate()" />
        } @else {
          {{ label() }}
        }
      </span>
      <span class="jui-expandable__chevron" aria-hidden="true">&rsaquo;</span>
    </button>
    <div [id]="contentId" class="jui-expandable__body" role="region" [attr.aria-labelledby]="triggerId">
      <div class="jui-expandable__content">
        <ng-content />
      </div>
    </div>
  `,
})
export class JuiExpandableComponent {
  /** Text of the trigger button. */
  readonly label = input('');
  /** Template rendered in the trigger instead of `label`. */
  readonly labelTemplate = input<TemplateRef<void> | null>(null);
  /** Initial state. A later change of this input resets the section to it. */
  readonly defaultOpen = input(false);
  /** Follows `defaultOpen`; the user's toggle overrides it. */
  readonly isOpen = linkedSignal(() => this.defaultOpen());

  private readonly uid = ++expandableUid;
  protected readonly contentId = `jui-expandable-${this.uid}`;
  /** Names the region after its trigger, so several open sections stay distinguishable. */
  protected readonly triggerId = `jui-expandable-${this.uid}-trigger`;

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}
