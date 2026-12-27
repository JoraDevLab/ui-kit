import { InjectionToken, Provider, inject } from '@angular/core';

/** Built-in strings of the kit's components; a component input, where there is one, wins. */
export interface JuiLabels {
  /** `jui-spinbox`: accessible name of the decrement button. */
  decrement: string;
  /** `jui-spinbox`: accessible name of the increment button. */
  increment: string;
  /** `jui-skeleton`: accessible name of the loading placeholder. */
  loading: string;
  /** `jui-input`: accessible name of the clear button. */
  clear: string;
  /** `jui-select`: the disabled first option while nothing is chosen. */
  selectPlaceholder: string;
  /** `jui-combobox`: shown in the closed field while nothing is picked. */
  comboboxPlaceholder: string;
  /** `jui-combobox`: shown in the field while the list is open and nothing is picked. */
  comboboxSearchPlaceholder: string;
  /** `jui-combobox`: shown when the search matches no option. */
  comboboxEmpty: string;
  /** `jui-modal` and `jui-bottom-sheet`: accessible name of the close button. */
  close: string;
  /** `jui-avatar-card`: accessible name of the edit button. */
  edit: string;
  /** `jui-avatar-card`: accessible name of the delete button. */
  delete: string;
  /** `jui-avatar-card`: accessible name of the remove button. */
  remove: string;
  /** `jui-tag-filter`: trigger text while nothing is picked, and the title of the mobile sheet. */
  tagFilterTrigger: string;
  /** `jui-tag-filter`: trigger text once tags are picked. A function so a language can pluralise. */
  tagFilterTriggerSelected: (count: number) => string;
  /** `jui-tag-filter`: placeholder of the search field. */
  tagFilterSearchPlaceholder: string;
  /** `jui-tag-filter`: accessible name of the search field. */
  tagFilterSearchLabel: string;
  /** `jui-tag-filter`: shown when the search matches no tag. */
  tagFilterEmpty: string;
  /** `jui-tag-filter`: the button that unpicks every tag. */
  tagFilterClearAll: string;
}

/** The English strings the kit ships with. */
export const JUI_DEFAULT_LABELS: Readonly<JuiLabels> = {
  decrement: 'Decrement',
  increment: 'Increment',
  loading: 'Loading',
  clear: 'Clear',
  selectPlaceholder: 'Select...',
  comboboxPlaceholder: 'Select...',
  comboboxSearchPlaceholder: 'Type to search...',
  comboboxEmpty: 'No matches',
  close: 'Close',
  edit: 'Edit',
  delete: 'Delete',
  remove: 'Remove',
  tagFilterTrigger: 'Filter by tags',
  tagFilterTriggerSelected: (count) => `Tags (${count})`,
  tagFilterSearchPlaceholder: 'Search tags...',
  tagFilterSearchLabel: 'Search tags',
  tagFilterEmpty: 'No tags found',
  tagFilterClearAll: 'Clear all',
};

/** The strings in effect. Defaults to `JUI_DEFAULT_LABELS`; set it with `provideJuiLabels()`. */
export const JUI_LABELS = new InjectionToken<Readonly<JuiLabels>>('JUI_LABELS', {
  providedIn: 'root',
  factory: () => JUI_DEFAULT_LABELS,
});

/** Overrides some of the kit's strings, for the app or a component subtree; the rest are kept. */
export function provideJuiLabels(labels: Partial<JuiLabels>): Provider {
  return {
    provide: JUI_LABELS,
    useFactory: (): Readonly<JuiLabels> => ({
      ...(inject(JUI_LABELS, { skipSelf: true, optional: true }) ?? JUI_DEFAULT_LABELS),
      ...labels,
    }),
  };
}
