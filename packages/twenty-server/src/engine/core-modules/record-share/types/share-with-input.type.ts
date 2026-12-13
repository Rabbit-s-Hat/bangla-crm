import { type RecordShareAccessLevel } from 'twenty-shared/types';

// Kept for API compatibility; BanglaCRM rejects any non-empty shareWith
export type ShareWithInput = {
  workspaceMemberId?: string;
  roleId?: string;
  everyone?: boolean;
  accessLevel: RecordShareAccessLevel;
};
