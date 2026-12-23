import { Timezone } from "../../timezones";
import { DateFieldSelection } from "../DateFieldSelection";
import { DateFormatSection } from "../DateFormatSection";
import { ParseState } from "../ParseState";
import { PhpDate } from "../PhpDate";
/**
 * Date format 'e' => timezone id
 */
export declare class TimezoneField implements DateFormatSection, DateFieldSelection {
    private fieldName;
    private conversion;
    constructor(fieldName: keyof Timezone, conversion?: (value: any) => any);
    render(p: PhpDate): string;
    parse(state: ParseState): ParseState;
    get displayTimezone(): boolean;
    get displayHours(): boolean;
    get displayMinutes(): boolean;
    get displaySeconds(): boolean;
    get displayMilliseconds(): boolean;
    get displayMicroseconds(): boolean;
    get displayDate(): boolean;
    get displayMonth(): boolean;
    get displayYear(): boolean;
}
