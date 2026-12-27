import { Type, reflectComponentType } from '@angular/core';

/**
 * Story parts for a `demo/<id>.ts` component, the file the docs site shows. Set `name` and `tags`
 * in the story itself: the indexer only sees tags written in the stories file.
 */
export function demoStory(component: Type<unknown>) {
  const selector = reflectComponentType(component)!.selector;
  return {
    parameters: { controls: { disable: true } },
    render: () => ({ moduleMetadata: { imports: [component] }, template: `<${selector}></${selector}>` }),
  };
}
