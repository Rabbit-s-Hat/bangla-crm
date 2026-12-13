import { useLingui } from '@lingui/react/macro';

import { AiChatInlineBanner } from '@/ai/components/AiChatInlineBanner';

export const AiChatUsageLimitReachedBanner = () => {
  const { t } = useLingui();

  return (
    <AiChatInlineBanner
      message={t`AI usage limit reached. Ask an admin to raise the limit.`}
    />
  );
};
