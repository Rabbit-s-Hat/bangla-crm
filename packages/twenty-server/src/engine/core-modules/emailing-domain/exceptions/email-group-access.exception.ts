// BanglaCRM: AGPL replacement for Twenty's Enterprise-licensed email group access exception.
export class EmailGroupAccessException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailGroupAccessException';
  }
}
