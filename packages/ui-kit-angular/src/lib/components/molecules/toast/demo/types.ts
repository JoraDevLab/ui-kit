import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JuiToastComponent } from '../toast.component';

@Component({
  selector: 'jui-demo-toast-types',
  standalone: true,
  imports: [JuiToastComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="display: grid; gap: 12px; max-width: 420px">
      <jui-toast type="success" title="Saved" description="Your changes are on the server." />
      <jui-toast type="info" title="New version" description="Reload to get it." />
      <jui-toast type="warning" title="Storage almost full" description="9 of 10 GB used." />
      <jui-toast type="error" title="Upload failed" description="The file is larger than 20 MB." />
    </div>
  `,
})
export class JuiDemoToastTypesComponent {}
