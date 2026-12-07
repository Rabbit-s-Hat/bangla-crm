import { Catch, type ExceptionFilter } from '@nestjs/common';

import { EmailGroupAccessException } from 'src/engine/core-modules/emailing-domain/exceptions/email-group-access.exception';
import { ForbiddenError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';

// BanglaCRM: AGPL replacement — email group access denials are returned as GraphQL Forbidden errors.
@Catch(EmailGroupAccessException)
export class EmailGroupAccessGraphqlApiExceptionFilter implements ExceptionFilter {
  catch(exception: EmailGroupAccessException) {
    throw new ForbiddenError(exception.message);
  }
}
