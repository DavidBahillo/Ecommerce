import { Component, computed, input } from '@angular/core';

/** Palette shades (see styles.scss). All are light enough for the dark initials (8.5:1 or more). */
const AVATAR_COLORS = [
  'var(--color-magenta-400)',
  'var(--color-cyan-400)',
  'var(--color-yellow-400)',
  'var(--color-green-400)',
  'var(--color-gray-200)',
  'var(--color-red-300)',
];

/** Initials avatar: consistent for the same name everywhere it appears. */
@Component({
  selector: 'app-avatar',
  template: `
    <span
      class="flex items-center justify-center rounded-full font-display font-bold text-night select-none"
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
