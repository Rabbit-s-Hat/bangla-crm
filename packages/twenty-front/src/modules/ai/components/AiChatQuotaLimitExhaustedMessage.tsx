import { useLingui } from '@lingui/react/macro';

import { AiChatErrorMessage } from '@/ai/components/AiChatErrorMessage';
import { type AiChatError } from '@/ai/types/AiChatError';

type AiChatQuotaLimitExhaustedMessageProps = {
  error: AiChatError;
};

export const AiChatQuotaLimitExhaustedMessage = ({
  error,
}: AiChatQuotaLimitExhaustedMessageProps) => {
  const { t } = useLingui();

  return (
    <AiChatErrorMessage
      error={error}
      hint={t`Ask an admin to raise the limit.`}
    />
  );
};
