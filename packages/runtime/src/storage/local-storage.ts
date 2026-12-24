export type Storage = {
  agentCompanion: string;
  chat: string;
  draftRecovery: string;
  theme: string;
  version: number;
  name: string;
};

const name = "mystudio";

export const storage: Storage = {
  agentCompanion: `${name}:agent-companion`,
  chat: `${name}:chat`,
  draftRecovery: `${name}:draft-recovery`,
  name,
  theme: `${name}:theme`,
  version: 2,
} as const;
