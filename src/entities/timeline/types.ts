export interface Event {
  year: number;
  description: string;
}

export interface Period {
  id: string;
  topic: string;
  start: number;
  end: number;
  events: Event[];
}