import { MatDialog } from '@angular/material/dialog';

export type AuthMode = 'sign-in' | 'sign-up';
export type AuthDialogData = { mode?: AuthMode; checkout?: boolean; reason?: 'review' | 'orders' } | null;

/** Opens the account dialog, loading it on demand so its forms stay out of the initial bundle. */
export async function openAuthDialog(dialog: MatDialog, data: AuthDialogData = null) {
  const { AuthDialog } = await import('./auth-dialog');
  return dialog.open(AuthDialog, { data, autoFocus: 'first-tabbable', ariaLabelledBy: 'auth-title' });
}
