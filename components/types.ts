export interface Item {
  id: string;
  name: string;
  type: string;
  image: string;
}

export type Collection = Item[];

export interface BookmarkState {
  [id: string]: boolean;
}
