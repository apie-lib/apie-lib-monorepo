import { DateFieldSelection } from "../DateFieldSelection";
import { DateFormatSection } from "../DateFormatSection";
import { ParseState } from "../ParseState";
import { PhpDate } from "../PhpDate";
export declare class DayStringSelection implements DateFormatSection, DateFieldSelection {
    private propertyName;
    private names;
    displayFields: Partial<DateFieldSelection>;
    constructor(propertyName: keyof PhpDate, names: Array<string>, displayFields?: Partial<DateFieldSelection>);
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
