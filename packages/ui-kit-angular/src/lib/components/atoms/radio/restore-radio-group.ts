const KIT_RADIOS = 'input[type="radio"].jui-radio__input, input[type="radio"].jui-radio-card__input';

/**
 * Undoes a native radio change in the whole `name` group: every radio goes back to its bound
 * `checked` attribute until the parent takes the new value.
 */
export function restoreRadioGroup(input: HTMLInputElement): void {
  for (const radio of radioGroupOf(input)) radio.checked = radio.defaultChecked;
}

function radioGroupOf(input: HTMLInputElement): HTMLInputElement[] {
  const root = input.getRootNode() as Partial<ParentNode>;
  if (!input.name || typeof root.querySelectorAll !== 'function') return [input];
  return Array.from(root.querySelectorAll<HTMLInputElement>(KIT_RADIOS)).filter(
    (radio) => radio.name === input.name && radio.form === input.form,
  );
}
