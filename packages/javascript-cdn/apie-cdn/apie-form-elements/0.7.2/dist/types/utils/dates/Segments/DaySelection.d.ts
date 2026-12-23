import { DateFieldSelection } from "../DateFieldSelection";
import { DateFormatSection } from "../DateFormatSection";
import { ParseState } from "../ParseState";
import { PhpDate } from "../PhpDate";
export declare class DaySelection implements DateFormatSection, DateFieldSelection {
    private propertyName;
    private prefixZero;
    private callback;
    displayFields: Partial<DateFieldSelection>;
    private parseCallback;
    private maxValue;
    constructor(propertyName: keyof PhpDate, prefixZero: boolean, callback?: null | ((i: any) => string | number), displayFields?: Partial<DateFieldSelection>, parseCallback?: null | ((state: ParseState) => ParseState), maxValue?: number);
    render(d: PhpDate): string;
    parse(state: ParseState): ParseState;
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
