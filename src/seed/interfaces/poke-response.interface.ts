
export interface PokeResponse {
    count: number;
    nest: string;
    previous: null;
    results: Result[];
}

export interface Result {
    name: string;
    url: string;
}