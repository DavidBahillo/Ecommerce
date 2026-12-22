import { Component, computed, input } from '@angular/core';

/** Light tints of the palette (see styles.scss). All keep the gray-900 initials at 9:1 or more. */
const AVATAR_COLORS = [
  'var(--color-magenta-100)',
  'var(--color-blue-100)',
  'var(--color-yellow-100)',
  'var(--color-green-100)',
  'var(--color-gray-100)',
  'var(--color-red-100)',
];

/** Initials avatar: consistent for the same name everywhere it appears. */
@Component({
  selector: 'app-avatar',
  template: `
    <span
      class="flex items-center justify-center rounded-full font-display font-bold text-ink select-none"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [style.font-size.px]="size() * 0.4"
      [style.background-color]="color()"
      aria-hidden="true"
      >{{ initials() }}</span
    >
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
    }
  `,
})
export class Avatar {
  name = input.required<string>();
  size = input(40);

  initials = computed(() =>
    this.name()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]!.toUpperCase())
      .join(''),
  );

  color = computed(() => {
    const hash = [...this.name()].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 7);
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  });
}
