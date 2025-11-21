export interface Location {
    name: string;
}

export class Character {
    constructor(
        public id: string,
        public name: string,
        public species: string,
        public location: Location,
        public image: string
    ) {}
};

export type Characters = Character[];