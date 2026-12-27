import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuiComboboxComponent, JuiComboboxOption } from '../combobox.component';

@Component({
  selector: 'jui-demo-combobox-basic',
  standalone: true,
  imports: [JuiComboboxComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="max-width: 320px">
      <jui-combobox label="Time zone" placeholder="Choose a time zone" [options]="zones" [(ngModel)]="zone" />
      <p style="margin: 12px 0 0">
        Value: <code>{{ zone || "''" }}</code>
      </p>
    </div>
  `,
})
export class JuiDemoComboboxBasicComponent {
  readonly zones: JuiComboboxOption[] = [
    { value: '', label: 'None' },
    { value: 'Europe/Dublin', label: 'Dublin', keywords: ['GMT', 'Ireland'] },
    { value: 'Europe/London', label: 'London', keywords: ['GMT', 'United Kingdom'] },
    { value: 'Europe/Lisbon', label: 'Lisbon', keywords: ['WET', 'Portugal'] },
    { value: 'Europe/Paris', label: 'Paris', keywords: ['CET', 'France'] },
    { value: 'Europe/Berlin', label: 'Berlin', keywords: ['CET', 'Germany'] },
    { value: 'Europe/Zurich', label: 'Zürich', keywords: ['CET', 'Switzerland'] },
    { value: 'Europe/Athens', label: 'Athens', keywords: ['EET', 'Greece'] },
    { value: 'Europe/Istanbul', label: 'Istanbul', keywords: ['TRT', 'Türkiye', 'Turkey'] },
    { value: 'America/New_York', label: 'New York', keywords: ['EST', 'United States'] },
    { value: 'America/Sao_Paulo', label: 'São Paulo', keywords: ['BRT', 'Brazil'] },
    { value: 'Asia/Tokyo', label: 'Tokyo', keywords: ['JST', 'Japan'] },
  ];
  zone = '';
}
