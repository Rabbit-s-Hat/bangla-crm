import { registerEnumType } from '@nestjs/graphql';

// BanglaCRM: AGPL declaration of the usage operation types (same names and values as the public GraphQL enum).
export enum UsageOperationType {
  ALL = 'ALL',
  AI_CHAT_TOKEN = 'AI_CHAT_TOKEN',
  AI_WORKFLOW_TOKEN = 'AI_WORKFLOW_TOKEN',
  WORKFLOW_EXECUTION = 'WORKFLOW_EXECUTION',
  CODE_EXECUTION = 'CODE_EXECUTION',
  WEB_SEARCH = 'WEB_SEARCH',
  CALL_RECORDING = 'CALL_RECORDING',
  EMAIL_SEND = 'EMAIL_SEND',
  MESSAGE_CAMPAIGN_SEND = 'MESSAGE_CAMPAIGN_SEND',
  API_REQUEST = 'API_REQUEST',
  WEBHOOK_CALL = 'WEBHOOK_CALL',
  STORAGE_FILE = 'STORAGE_FILE',
  RECORD_WRITE = 'RECORD_WRITE',
  SUBSCRIPTION = 'SUBSCRIPTION',
}

registerEnumType(UsageOperationType, {
  name: 'UsageOperationType',
});
