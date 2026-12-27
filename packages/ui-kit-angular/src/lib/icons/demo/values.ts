import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiIconComponent } from '../icon.component';
import { JuiIconValue, juiImage, juiMask, juiSvg } from '../icon.types';

const STAR =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
  '<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>';
const FLAG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
  '<rect width="24" height="8" fill="#e5484d"/><rect y="8" width="24" height="8" fill="#f5d90a"/>' +
  '<rect y="16" width="24" height="8" fill="#30a46c"/></svg>';

@Component({
  selector: 'jui-demo-icon-values',
  standalone: true,
  imports: [JuiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul style="display: flex; flex-wrap: wrap; gap: 24px; list-style: none; padding: 0; --jui-icon-size: 32px">
      @for (item of items; track item.kind) {
        <li style="display: flex; align-items: center; gap: 8px; margin: 0; color: var(--jui-c-brand-text)">
          <jui-icon [value]="item.value" [label]="item.kind" />
          <code>{{ item.kind }}</code>
        </li>
      }
    </ul>
  `,
})
export class JuiDemoIconValuesComponent {
  readonly items: { kind: string; value: JuiIconValue }[] = [
    { kind: 'text', value: '★' },
    { kind: 'mask', value: juiMask(STAR) },
    { kind: 'svg', value: juiSvg(FLAG) },
    { kind: 'image', value: juiImage('data:image/svg+xml,' + encodeURIComponent(FLAG)) },
  ];
}
