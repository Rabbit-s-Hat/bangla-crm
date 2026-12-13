import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { UserWorkspaceEntity } from 'src/engine/core-modules/user-workspace/user-workspace.entity';

// BanglaCRM: custom AI providers (AI_PROVIDERS, e.g. a self-configured OpenRouter) stay available up to this many
// distinct users, the same complimentary allowance Twenty gives self-hosters. Built-in catalog providers
// (including OpenRouter) are never limited.
export const CUSTOM_AI_PROVIDER_MAX_USERS = 25;

const REFRESH_INTERVAL_MS = 10 * 60 * 1000;

@Injectable()
export class CustomAiProviderAllowanceService {
  private readonly logger = new Logger(CustomAiProviderAllowanceService.name);
  // Allowed until the first count finishes, so a cold start never drops configured models.
  private isAllowed = true;
  private lastCheckAt = 0;

  constructor(
    @InjectRepository(UserWorkspaceEntity)
    private readonly userWorkspaceRepository: Repository<UserWorkspaceEntity>,
  ) {}

  // The inference path cannot wait for a count: it reads the last answer and refreshes in the background when stale.
  getCachedIsAllowed(): boolean {
    if (Date.now() - this.lastCheckAt > REFRESH_INTERVAL_MS) {
      this.lastCheckAt = Date.now();
      void this.refresh();
    }

    return this.isAllowed;
  }

  private async refresh(): Promise<void> {
    try {
      const result = await this.userWorkspaceRepository
        .createQueryBuilder('userWorkspace')
        .select('COUNT(DISTINCT userWorkspace.userId)', 'count')
        .where('userWorkspace.deletedAt IS NULL')
        .getRawOne<{ count: string }>();

      this.isAllowed =
        Number(result?.count ?? 0) <= CUSTOM_AI_PROVIDER_MAX_USERS;
    } catch (error) {
      // A failed count never disables AI: the previous answer stands.
      this.logger.warn(
        `Could not count users for the custom AI provider allowance: ${error}`,
      );
    }
  }
}
