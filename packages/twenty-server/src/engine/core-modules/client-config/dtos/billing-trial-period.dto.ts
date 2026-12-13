import { Field, ObjectType } from '@nestjs/graphql';

// BanglaCRM has no in-app billing. The type is kept so the client config
// GraphQL shape stays stable; the server always returns an empty list.
@ObjectType('BillingTrialPeriod')
export class BillingTrialPeriodDTO {
  @Field(() => Number)
  duration: number;

  @Field(() => Boolean)
  isCreditCardRequired: boolean;
}
