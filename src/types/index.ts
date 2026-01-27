export interface Character {
  id: number;
  name: string;
  age?: number | string;
  birthdate?: string;
  gender: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
}