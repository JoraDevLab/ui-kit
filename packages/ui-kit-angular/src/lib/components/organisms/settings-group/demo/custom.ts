import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiSettingsGroupComponent, JuiSettingsItem } from '../settings-group.component';

@Component({
  selector: 'jui-demo-settings-group-custom',
  standalone: true,
  imports: [JuiSettingsGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jui-settings-group title="About" [items]="items" style="max-width: 420px">
      <a
        custom-items
        class="jui-settings-group__item"
        href="https://github.com/JoraDevLab/ui-kit"
        target="_blank"
        rel="noopener"
        style="text-decoration: none"
      >
        <span class="jui-settings-group__body">
          <span class="jui-settings-group__label">Source code</span>
          <span class="jui-settings-group__detail">Opens GitHub</span>
        </span>
        <span class="jui-settings-group__chevron" aria-hidden="true">&rsaquo;</span>
      </a>
    </jui-settings-group>
  `,
})
export class JuiDemoSettingsGroupCustomComponent {
  readonly items: JuiSettingsItem[] = [{ itemId: 'version', icon: 'ℹ️', label: 'Version', detail: '2.4.0' }];
}
