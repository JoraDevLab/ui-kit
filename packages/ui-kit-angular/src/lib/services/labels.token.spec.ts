import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { JuiAvatarCardComponent } from '../components/molecules/avatar-card/avatar-card.component';
import { JuiBottomSheetComponent } from '../components/organisms/bottom-sheet/bottom-sheet.component';
import { JuiComboboxComponent } from '../components/molecules/combobox/combobox.component';
import { JuiInputComponent } from '../components/atoms/input/input.component';
import { JuiModalComponent } from '../components/organisms/modal/modal.component';
import { JuiSelectComponent } from '../components/atoms/select/select.component';
import { JuiSkeletonComponent } from '../components/atoms/skeleton/skeleton.component';
import { JuiSpinboxComponent } from '../components/atoms/spinbox/spinbox.component';
import { JuiTagFilterComponent } from '../components/molecules/tag-filter/tag-filter.component';
import { JUI_DEFAULT_LABELS, JUI_LABELS, provideJuiLabels } from './labels.token';

@Component({
  standalone: true,
  imports: [
    JuiAvatarCardComponent,
    JuiBottomSheetComponent,
    JuiComboboxComponent,
    JuiInputComponent,
    JuiModalComponent,
    JuiSelectComponent,
    JuiSkeletonComponent,
    JuiSpinboxComponent,
    JuiTagFilterComponent,
  ],
  template: `
    <jui-spinbox [incrementLabel]="incrementOverride()" />
    <jui-skeleton />
    <jui-input [clearable]="true" />
    <jui-select [options]="[]" />
    <jui-combobox [options]="[]" />
    <jui-modal [open]="true" title="T" />
    <jui-bottom-sheet [open]="true" title="T" closeLabel="Local close" />
    <jui-avatar-card name="A" />
    <jui-tag-filter [tags]="['a']" [selected]="['a']" />
  `,
})
class HostComponent {
  readonly incrementOverride = signal<string | undefined>(undefined);
}

@Component({
  standalone: true,
  imports: [JuiModalComponent, JuiSkeletonComponent],
  providers: [provideJuiLabels({ close: 'Subtree close' })],
  template: `<jui-modal [open]="true" title="T" /><jui-skeleton />`,
})
class NestedComponent {}

const RU = {
  decrement: 'Меньше',
  increment: 'Больше',
  loading: 'Загрузка',
  clear: 'Очистить',
  selectPlaceholder: 'Выберите...',
  comboboxPlaceholder: 'Найдите...',
  close: 'Закрыть',
  edit: 'Изменить',
  delete: 'Удалить',
  tagFilterTriggerSelected: (n: number) => `Теги: ${n}`,
};

function render(providers: unknown[] = []) {
  TestBed.configureTestingModule({ imports: [HostComponent], providers: providers as never[] });
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  return fixture;
}

const names = (el: HTMLElement, selector: string): (string | null)[] =>
  Array.from(el.querySelectorAll(selector)).map((n) => n.getAttribute('aria-label'));

describe('JUI_LABELS', () => {
  it('defaults to the English strings', () => {
    const el = render().nativeElement as HTMLElement;
    expect(TestBed.inject(JUI_LABELS)).toBe(JUI_DEFAULT_LABELS);
    expect(names(el, '.jui-spinbox__btn')).toEqual(['Decrement', 'Increment']);
    expect(el.querySelector('jui-skeleton')!.getAttribute('aria-label')).toBe('Loading');
    expect(el.querySelector('.jui-modal__close')!.getAttribute('aria-label')).toBe('Close');
    expect(el.querySelector('option')!.textContent).toBe('Select...');
    expect(el.querySelector('.jui-combobox__field')!.getAttribute('placeholder')).toBe('Select...');
    expect(el.querySelector('.jui-tag-filter__label')!.textContent).toBe('Tags (1)');
  });

  it('is replaced key by key through provideJuiLabels', () => {
    const el = render([provideJuiLabels(RU)]).nativeElement as HTMLElement;
    expect(names(el, '.jui-spinbox__btn')).toEqual(['Меньше', 'Больше']);
    expect(el.querySelector('jui-skeleton')!.getAttribute('aria-label')).toBe('Загрузка');
    expect(el.querySelector('.jui-input__clear')!.getAttribute('aria-label')).toBe('Очистить');
    expect(el.querySelector('option')!.textContent).toBe('Выберите...');
    expect(el.querySelector('.jui-combobox__field')!.getAttribute('placeholder')).toBe('Найдите...');
    expect(el.querySelector('.jui-modal__close')!.getAttribute('aria-label')).toBe('Закрыть');
    expect(el.querySelector('.jui-avatar-card__edit')!.getAttribute('aria-label')).toBe('Изменить');
    expect(el.querySelector('.jui-tag-filter__label')!.textContent).toBe('Теги: 1');
  });

  it('keeps the English text for keys that were not given', () => {
    const el = render([provideJuiLabels({ close: 'Закрыть' })]).nativeElement as HTMLElement;
    expect(el.querySelector('.jui-spinbox__btn')!.getAttribute('aria-label')).toBe('Decrement');
  });

  it('lets an input on the component win over the token', () => {
    const fixture = render([provideJuiLabels(RU)]);
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.jui-bottom-sheet__close')!.getAttribute('aria-label')).toBe('Local close');
    fixture.componentInstance.incrementOverride.set('Plus one');
    fixture.detectChanges();
    expect(names(el, '.jui-spinbox__btn')).toEqual(['Меньше', 'Plus one']);
  });

  it('builds on the labels provided further up', () => {
    TestBed.configureTestingModule({
      imports: [NestedComponent],
      providers: [provideJuiLabels({ close: 'App close', loading: 'App loading' })],
    });
    const fixture = TestBed.createComponent(NestedComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.jui-modal__close')!.getAttribute('aria-label')).toBe('Subtree close');
    expect(el.querySelector('jui-skeleton')!.getAttribute('aria-label')).toBe('App loading');
  });
});
