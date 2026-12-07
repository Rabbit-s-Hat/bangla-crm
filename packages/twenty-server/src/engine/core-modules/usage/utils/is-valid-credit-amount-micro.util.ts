// BanglaCRM: a credit amount (in micro-credits) is usable when it is a whole, non-negative, safe integer.
export const isValidCreditAmountMicro = (amountMicro: number): boolean =>
  Number.isSafeInteger(amountMicro) && amountMicro >= 0;
