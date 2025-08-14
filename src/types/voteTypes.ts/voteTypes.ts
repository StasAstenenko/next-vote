export interface PollOption {
  id: number;
  value: string;
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  endDate?: string | null;
  participantsCount: number;
}

export interface Errors {
  title?: boolean;
  description?: boolean;
  options?: boolean[];
  endDate?: boolean;
}

export interface PollData {
  id: string;
  title: string;
  description: string;
  options: OPT[];
  participantsCount: number;
  votedUsers?: string[];
  endDate?: string;
  createdAt?: string;
}

interface OPT {
  id: string;
  text: string;
  votes: number;
}
