
export interface MissionData {
  commitment: string;
  competence: string;
  opportunity: string;
  profileImage?: string; // Base64 string
}

export interface MissionVariation {
  title: string;
  content: string;
  explanation: string;
}

export interface SynthesisResponse {
  variations: MissionVariation[];
}

export enum Step {
  INTRO = 'intro',
  PHOTO = 'photo',
  COMMITMENT = 'commitment',
  COMPETENCE = 'competence',
  OPPORTUNITY = 'opportunity',
  SYNTHESIZING = 'synthesizing',
  RESULTS = 'results'
}
