export class DateUtils {
  static currentIsoDate(): string {
    return new Date().toISOString();
  }

  static format(date: Date, locale = 'en-US'): string {
    return new Intl.DateTimeFormat(locale).format(date);
  }

  static addDays(date: Date, days: number): Date {
    return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
  }

  static future(days: number): Date {
    return this.addDays(new Date(), days);
  }

  static past(days: number): Date {
    return this.addDays(new Date(), -days);
  }
}
