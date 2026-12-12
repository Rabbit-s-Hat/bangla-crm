import { Injectable } from '@nestjs/common';

import { type RecordUsageInput } from 'src/engine/core-modules/usage/types/record-usage-input.type';

// BanglaCRM: Twenty's usage metering pipeline (ClickHouse event logs, rollups) is Enterprise-licensed and not part
// of this build. Upstream it only records when ClickHouse event logs are enabled, which the BanglaCRM install does
// not ship, so this AGPL recorder that records nothing behaves the same for BanglaCRM customers.
@Injectable()
export class UsageRecorderService {
  async record(
    _workspaceId: string,
    _inputs: RecordUsageInput[],
  ): Promise<void> {
    return;
  }

  accumulate(_workspaceId: string, _input: RecordUsageInput): void {
    return;
  }

  // Called on shutdown; nothing is buffered.
  async flushAndStop(): Promise<void> {
    return;
  }
}
