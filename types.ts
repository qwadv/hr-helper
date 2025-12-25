
export interface Person {
  id: string;
  name: string;
}

export interface Group {
  id: number;
  members: Person[];
  name?: string;
}

export type ViewType = 'setup' | 'lucky-draw' | 'grouping';
