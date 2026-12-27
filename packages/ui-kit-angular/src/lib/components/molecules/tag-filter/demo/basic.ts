import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { JuiTagFilterComponent } from '../tag-filter.component';

@Component({
  selector: 'jui-demo-tag-filter-basic',
  standalone: true,
  imports: [JuiTagFilterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-tag-filter [tags]="tags" [selected]="selected()" (selectionChange)="selected.set($event)" />
    <ul style="margin: 12px 0 0; padding-left: 20px">
      @for (item of visible(); track item.name) {
        <li>{{ item.name }} ({{ item.tags.join(', ') }})</li>
      }
    </ul>
  `,
})
export class JuiDemoTagFilterBasicComponent {
  readonly tags = ['backend', 'design', 'docs', 'frontend', 'infra', 'qa'];
  readonly selected = signal<string[]>([]);

  private readonly items = [
    { name: 'Payment API', tags: ['backend', 'infra'] },
    { name: 'Landing page', tags: ['design', 'frontend'] },
    { name: 'Release notes', tags: ['docs'] },
    { name: 'Smoke tests', tags: ['qa', 'frontend'] },
  ];

  readonly visible = computed(() => {
    const picked = this.selected();
    return picked.length ? this.items.filter((i) => i.tags.some((t) => picked.includes(t))) : this.items;
  });
}
