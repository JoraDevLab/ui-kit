import { Component, ChangeDetectionStrategy, input, computed, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { JuiIconComponent } from '../../../icons/icon.component';
import { JuiIconValue } from '../../../icons/icon.types';

export interface JuiNavLink {
  /** Link text, and the `track` key: keep it unique within a section. */
  label: string;
  /** Target of the link. Without it the item is plain text: not a link, not focusable. */
  href?: string;
  /** Forces the active state either way, overriding `activeHref` matching. */
  active?: boolean;
  /** Glyph before the label: text, emoji or a `juiMask()`/`juiSvg()`/`juiImage()` value. */
  icon?: string | JuiIconValue;
}

export interface JuiNavSection {
  /** Small uppercase heading above the links, and the `track` key. */
  title: string;
  /** Links of the section, in order. */
  links: JuiNavLink[];
}

interface ResolvedLink {
  link: JuiNavLink;
  isActive: boolean;
}

interface ResolvedSection {
  title: string;
  titleId: string;
  links: ResolvedLink[];
}

let sidebarUid = 0;

/** Navigation column of plain `<a href>` links; `interceptNavigation` hands clicks to a router. */
@Component({
  selector: 'jui-sidebar',
  standalone: true,
  imports: [JuiIconComponent, NgTemplateOutlet],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jui-sidebar',
    '[class.jui-sidebar--collapsed]': 'collapsed()',
  },
})
export class JuiSidebarComponent {
  /** Brand mark on a gradient plate. A `juiImage()` value is shown as is, without the plate. */
  readonly brandIcon = input<string | JuiIconValue>('');
  /** Product name next to the mark, painted with the hero gradient. Hidden when collapsed. */
  readonly brandName = input('');
  /** Small label under the name, such as `v1.4`. Hidden when collapsed. */
  readonly brandVersion = input('');
  /** Navigation groups, in order. */
  readonly sections = input<JuiNavSection[]>([]);
  /** 64px icon rail: hides the brand text, section titles and link labels. */
  readonly collapsed = input(false);
  /**
   * Current path. A link is active when its `href` equals it or is a prefix of it followed by
   * `/`; `/` matches only exactly. A link's own `active` wins.
   */
  readonly activeHref = input<string>('');
  /** Accessible name of the `<nav>`. Set it when the page has more than one navigation landmark. */
  readonly navLabel = input('');
  /**
   * Turns a plain left click on a link (no modifier key) into `(navigate)` instead of a page
   * load. Ctrl/Cmd/Shift-click and the middle button keep the browser's behaviour.
   */
  readonly interceptNavigation = input(false);
  /** The link a plain click activated, for the app's router. Emitted only with `interceptNavigation`. */
  readonly navigate = output<JuiNavLink>();

  /** `image` icons are already full-colour artwork; drop the gradient plate behind them. */
  readonly brandIconIsImage = computed(() => {
    const icon = this.brandIcon();
    return typeof icon === 'object' && icon.kind === 'image';
  });

  private readonly uid = ++sidebarUid;

  readonly resolvedSections = computed<ResolvedSection[]>(() => {
    const current = this.activeHref();
    return this.sections().map((section, i) => ({
      title: section.title,
      titleId: `jui-sidebar-${this.uid}-section-${i}`,
      links: section.links.map((link) => ({ link, isActive: this.computeActive(link, current) })),
    }));
  });

  protected onLinkClick(event: MouseEvent, link: JuiNavLink): void {
    if (!this.interceptNavigation() || event.defaultPrevented) return;
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.navigate.emit(link);
  }

  private computeActive(link: JuiNavLink, current: string): boolean {
    if (link.active !== undefined) return link.active;
    const href = link.href;
    if (!current || !href) return false;
    if (href === '/') return current === href;
    return current === href || current.startsWith(href + '/');
  }
}
