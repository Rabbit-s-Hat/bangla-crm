import { UserInputError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';
import { type RecordShareException } from 'src/engine/core-modules/record-share/record-share.exception';

export const recordShareGraphqlApiExceptionHandler = (
  error: RecordShareException,
): never => {
  throw new UserInputError(error);
};
