import { registerEnumType } from '@nestjs/graphql';

// BanglaCRM: AGPL declaration of the usage resource types (same names and values as the public GraphQL enum).
export enum UsageResourceType {
  AI = 'AI',
  WORKFLOW = 'WORKFLOW',
  APP = 'APP',
  STORAGE = 'STORAGE',
  API = 'API',
  LOGIC_FUNCTION = 'LOGIC_FUNCTION',
  EMAIL = 'EMAIL',
  WEBHOOK = 'WEBHOOK',
  RECORD = 'RECORD',
}

registerEnumType(UsageResourceType, {
  name: 'UsageResourceType',
});
