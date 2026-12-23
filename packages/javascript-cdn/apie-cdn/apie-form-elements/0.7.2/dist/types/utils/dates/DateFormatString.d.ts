import { DateFieldSelection } from './DateFieldSelection';
import { PhpDate } from './PhpDate';
export declare class DateFormatString implements DateFieldSelection {
    private dateFormat;
    private formats;
    constructor(dateFormatString: string);
    convertToString(date: PhpDate): string;
    isValid(date: PhpDate): boolean;
    createFromString(input: string, date?: PhpDate): PhpDate;
    private appendRegex;
    get displayHours(): boolean;
    get displayMinutes(): boolean;
    get displaySeconds(): boolean;
    get displayMilliseconds(): boolean;
    get displayMicroseconds(): boolean;
    get displayDate(): boolean;
    get displayMonth(): boolean;
    get displayYear(): boolean;
    get displayTimezone(): boolean;
}
