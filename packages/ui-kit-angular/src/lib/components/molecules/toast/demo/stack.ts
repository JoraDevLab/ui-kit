import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JuiToastComponent } from '../toast.component';
import { JuiButtonComponent } from '../../../atoms/button/button.component';

@Component({
  selector: 'jui-demo-toast-stack',
  standalone: true,
  imports: [JuiToastComponent, JuiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button juiButton size="sm" (clicked)="add()">Archive a task</button>
    <div style="display: grid; gap: 8px; margin-top: 12px; max-width: 420px">
      @for (id of messages(); track id) {
        <jui-toast type="success" [title]="'Task ' + id + ' archived'">
          <button juiButton size="sm" variant="ghost" (clicked)="dismiss(id)">Dismiss</button>
        </jui-toast>
      }
    </div>
  `,
})
export class JuiDemoToastStackComponent {
  readonly messages = signal<number[]>([]);
  private nextId = 1;

  protected add(): void {
    const id = this.nextId++;
    this.messages.update((list) => [...list, id]);
  }

  protected dismiss(id: number): void {
    this.messages.update((list) => list.filter((m) => m !== id));
  }
}
