export type User = {
  id: number;
  email: string;
  name: string;
};

export type SignUpParams = {
  email: string;
  password: string;
  name: string;
  checkout?: boolean;
  dialogId: string;
};

export type SignInParams = Omit<SignUpParams, 'name'>;

export const DEMO_USER = {
  name: 'Robin Vega',
  email: 'demo@sidequest.supply',
  password: 'player-two',
} as const;
