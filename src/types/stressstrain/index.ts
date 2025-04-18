export interface StressStrainType {
  id: number;
  date: string;
  point: string;
  temp: number;
  state: number;
  RGstress?: number;
  SGstrain?: number;
  SFGstress?: number;
}