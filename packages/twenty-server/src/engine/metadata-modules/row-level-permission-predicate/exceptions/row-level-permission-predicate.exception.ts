import { type MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import { CustomException } from 'src/utils/custom-exception';

export enum RowLevelPermissionPredicateExceptionCode {
  ROW_LEVEL_PERMISSION_PREDICATE_NOT_FOUND = 'ROW_LEVEL_PERMISSION_PREDICATE_NOT_FOUND',
  INVALID_ROW_LEVEL_PERMISSION_PREDICATE_DATA = 'INVALID_ROW_LEVEL_PERMISSION_PREDICATE_DATA',
  ROW_LEVEL_PERMISSION_FEATURE_DISABLED = 'ROW_LEVEL_PERMISSION_FEATURE_DISABLED',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
}

export const ROW_LEVEL_PERMISSION_RULES_NOT_AVAILABLE_MESSAGE =
  'Row-level permission rules are not available in BanglaCRM';

export class RowLevelPermissionPredicateException extends CustomException<RowLevelPermissionPredicateExceptionCode> {
  constructor(
    message: string,
    code: RowLevelPermissionPredicateExceptionCode,
    { userFriendlyMessage }: { userFriendlyMessage?: MessageDescriptor } = {},
  ) {
    super(message, code, {
      userFriendlyMessage:
        userFriendlyMessage ??
        msg`Row-level permission rules are not available in BanglaCRM.`,
    });
  }
}
