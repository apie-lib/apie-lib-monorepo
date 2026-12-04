import toRegexRange from "to-regex-range";
import { maxDay, PhpDate } from "./PhpDate";
import { timezones } from "./timezones";
function parseString(parseState, options, success = null, failure = null) {
    for (let option of options) {
        if (parseState.bytesToRead.startsWith(option)) {
            parseState.bytesToRead = parseState.bytesToRead.substring(option.length);
            success && success(option);
            return parseState;
        }
    }
    failure && failure(options);
    return parseState;
}
function getTimeZoneAbbreviations() {
    const date = new Date();
    const timeZones = Intl.supportedValuesOf('timeZone');
    const abbreviations = new Set();
    timeZones.forEach(timeZone => {
        var _a;
        const options = { timeZone, timeZoneName: 'short' };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        const parts = formatter.formatToParts(date);
        const abbreviation = (_a = parts.find(part => part.type === 'timeZoneName')) === null || _a === void 0 ? void 0 : _a.value;
        if (abbreviation) {
            if (/^GMT[\-+]\d{1,2}$/.test(abbreviation)) {
                abbreviations.add(abbreviation + ':00');
            }
            else {
                abbreviations.add(abbreviation);
            }
        }
    });
    const res = Array.from(abbreviations);
    res.sort((a, b) => a.length > b.length ? -1 : 1);
    return res;
}
function parsePrefixedNumber(parseState, numberOfCharacters, success = null, failure = null) {
    const number = parseState.bytesToRead.substring(0, numberOfCharacters);
    parseState.bytesToRead = parseState.bytesToRead.substring(numberOfCharacters);
    const data = String(Number(number));
    if (number !== '' && Number(number) === Number(data)) {
        success && success(Number(number));
    }
    else {
        failure && failure(['A number']);
    }
    return parseState;
}
function generateRegexForRange(minimum, maximum) {
    return new RegExp('^' + toRegexRange(minimum, maximum) + '(\b|$)');
}
function parseNumber(parseState, minimum, maximum, success = null, failure = null) {
    const regex = generateRegexForRange(minimum, maximum);
    const match = parseState.bytesToRead.match(regex);
    if (!match) {
        failure && failure(['A number between ' + minimum + ' and ' + maximum]);
        return parseState;
    }
    const number = Number(match[0]);
    parseState.bytesToRead = parseState.bytesToRead.substring(match[0].length);
    if (match[0] === String(number)) {
        success && success(Number(number));
    }
    else {
        failure && failure(['A number']);
    }
    return parseState;
}
function warning(warning) {
    throw new Error(warning);
    //console.warn(warning);
}
const defaultParseError = (state) => (options) => {
    warning('I expect "' + options.join('", "') + '" but found "' + state.bytesToRead + '"');
};
class CharacterConstant {
    constructor(character) {
        this.character = character;
    }
    render() {
        return this.character;
    }
    parse(state) {
        return parseString(state, [this.character], null, defaultParseError(state));
    }
}
class DaySelection {
    constructor(propertyName, prefixZero, callback = null, displayFields = {}, parseCallback = null) {
        this.propertyName = propertyName;
        this.prefixZero = prefixZero;
        this.callback = callback;
        this.displayFields = displayFields;
        this.parseCallback = parseCallback;
    }
    render(d) {
        let dayNumber = d[this.propertyName];
        if (null !== this.callback) {
            dayNumber = this.callback(dayNumber);
        }
        if (dayNumber === null || Number.isNaN(dayNumber) || dayNumber > 99) {
            return '--';
        }
        if (this.prefixZero && dayNumber < 10) {
            return '0' + dayNumber;
        }
        return String(dayNumber);
    }
    parse(state) {
        if (!this.parseCallback) {
            return state;
        }
        return this.parseCallback(state);
    }
    get displayHours() {
        var _a;
        return (_a = this.displayFields.displayHours) !== null && _a !== void 0 ? _a : false;
    }
    get displayMinutes() {
        var _a;
        return (_a = this.displayFields.displayMinutes) !== null && _a !== void 0 ? _a : false;
    }
    get displaySeconds() {
        var _a;
        return (_a = this.displayFields.displaySeconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayMilliseconds() {
        var _a;
        return (_a = this.displayFields.displayMilliseconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayMicroseconds() {
        var _a;
        return (_a = this.displayFields.displayMicroseconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayDate() {
        var _a;
        return (_a = this.displayFields.displayDate) !== null && _a !== void 0 ? _a : false;
    }
    get displayMonth() {
        var _a;
        return (_a = this.displayFields.displayMonth) !== null && _a !== void 0 ? _a : false;
    }
    get displayYear() {
        var _a;
        return (_a = this.displayFields.displayYear) !== null && _a !== void 0 ? _a : false;
    }
    get displayTimezone() {
        var _a;
        return (_a = this.displayFields.displayTimezone) !== null && _a !== void 0 ? _a : false;
    }
}
class DayStringSelection {
    constructor(propertyName, names, displayFields = {}) {
        this.propertyName = propertyName;
        this.names = names;
        this.displayFields = displayFields;
    }
    render(d) {
        const propertyValue = d[this.propertyName];
        if (propertyValue === null) {
            return '--';
        }
        return this.names[propertyValue];
    }
    parse(state) {
        return parseString(state, this.names, null, defaultParseError(state));
    }
    get displayHours() {
        var _a;
        return (_a = this.displayFields.displayHours) !== null && _a !== void 0 ? _a : false;
    }
    get displayMinutes() {
        var _a;
        return (_a = this.displayFields.displayMinutes) !== null && _a !== void 0 ? _a : false;
    }
    get displaySeconds() {
        var _a;
        return (_a = this.displayFields.displaySeconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayMilliseconds() {
        var _a;
        return (_a = this.displayFields.displayMilliseconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayMicroseconds() {
        var _a;
        return (_a = this.displayFields.displayMicroseconds) !== null && _a !== void 0 ? _a : false;
    }
    get displayDate() {
        var _a;
        return (_a = this.displayFields.displayDate) !== null && _a !== void 0 ? _a : false;
    }
    get displayMonth() {
        var _a;
        return (_a = this.displayFields.displayMonth) !== null && _a !== void 0 ? _a : false;
    }
    get displayYear() {
        var _a;
        return (_a = this.displayFields.displayYear) !== null && _a !== void 0 ? _a : false;
    }
    get displayTimezone() {
        var _a;
        return (_a = this.displayFields.displayTimezone) !== null && _a !== void 0 ? _a : false;
    }
}
class DaySuffix {
    render(d) {
        if (d.resolvedDate === null) {
            return '';
        }
        switch (d.resolvedDate) {
            case 1: return 'st';
            case 2: return 'nd';
            case 3: return 'rd';
            default: return 'th';
        }
        ;
    }
    parse(state) {
        return parseString(state, ['st', 'nd', 'rd', 'th'], null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return true;
    }
    get displayMonth() {
        return false;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return false;
    }
}
class DayOfTheYear {
    render(date) {
        const startOfYear = new Date(Number(date.year), 0, 1);
        const diff = date.toDate().getTime() - startOfYear.getTime();
        const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
        return String(dayOfYear);
    }
    parse(state) {
        return parseNumber(state, 0, 365, null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return true;
    }
    get displayMonth() {
        return true;
    }
    get displayYear() {
        return true;
    }
    get displayTimezone() {
        return false;
    }
}
class WeekNumber {
    render(date) {
        const tempDate = new Date(date.toDate().getTime());
        tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() + 6) % 7);
        const firstThursday = new Date(tempDate.getFullYear(), 0, 4);
        firstThursday.setDate(firstThursday.getDate() + 3 - (firstThursday.getDay() + 6) % 7);
        const weekNumber = Math.floor((tempDate.getTime() - firstThursday.getTime()) / (1000 * 60 * 60 * 24 * 7)) + 1;
        return String(weekNumber);
    }
    parse(state) {
        return parseNumber(state, 1, 53, null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return true;
    }
    get displayMonth() {
        return true;
    }
    get displayYear() {
        return true;
    }
    get displayTimezone() {
        return false;
    }
}
class NumberOfDaysInMonth {
    render(date) {
        return String(maxDay(date.resolvedYear, date.resolvedMonth));
    }
    parse(state) {
        return parseString(state, ['28', '29', '30', '31'], null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return false;
    }
    get displayMonth() {
        return true;
    }
    get displayYear() {
        return true;
    }
    get displayTimezone() {
        return false;
    }
}
class IsAmOrPm {
    constructor(amText, pmText) {
        this.amText = amText;
        this.pmText = pmText;
    }
    render(d) {
        if (d.resolvedHours === null) {
            return '--';
        }
        return d.resolvedHours <= 12 ? this.amText : this.pmText;
    }
    parse(state) {
        return parseString(state, [this.amText, this.pmText], null, defaultParseError(state));
    }
    get displayHours() {
        return true;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return false;
    }
    get displayMonth() {
        return false;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return false;
    }
}
class SwatchTime {
    render(phpDate) {
        const date = phpDate.toDate();
        // Convert the current date to UTC
        const utcHours = date.getUTCHours();
        const utcMinutes = date.getUTCMinutes();
        const utcSeconds = date.getUTCSeconds();
        // Calculate the total seconds since midnight UTC
        const totalSeconds = utcHours * 3600 + utcMinutes * 60 + utcSeconds;
        // Adjust for BMT (UTC+1)
        const bmtSeconds = totalSeconds + 3600;
        // Calculate the Swatch .beats
        const swatchBeats = Math.floor((bmtSeconds / 86.4) % 1000);
        return String(swatchBeats);
    }
    parse(state) {
        return parseNumber(state, 0, 1000, null, defaultParseError(state));
    }
    get displayHours() {
        return true;
    }
    get displayMinutes() {
        return true;
    }
    get displaySeconds() {
        return true;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return false;
    }
    get displayMonth() {
        return false;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return false;
    }
}
class WeekYear {
    render(date) {
        const tempDate = date.toDate();
        tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() + 6) % 7);
        return String(tempDate.getFullYear());
    }
    parse(state) {
        return parseNumber(state, 1000, 9999, null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return true;
    }
    get displayMonth() {
        return true;
    }
    get displayYear() {
        return true;
    }
    get displayTimezone() {
        return false;
    }
}
class IsDst {
    render(phpDate) {
        const date = phpDate.toDate();
        const jan = new Date(date.getFullYear(), 0, 1); // January 1st (likely non-DST)
        const jul = new Date(date.getFullYear(), 6, 1); // July 1st (likely DST)
        const standardTimezoneOffset = Math.max(jan.getTimezoneOffset(), jul.getTimezoneOffset());
        // Compare current date's offset with the standard offset
        return date.getTimezoneOffset() < standardTimezoneOffset ? '1' : '0';
    }
    parse(state) {
        return parseString(state, ['0', '1'], null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return true;
    }
    get displayMonth() {
        return true;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return false;
    }
}
class TimezoneAbbreviation {
    render(date) {
        var _a;
        // Use Intl.DateTimeFormat to get the timezone abbreviation
        const timezone = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(date.toDate());
        // Extract the timeZoneName part
        const timeZoneName = (_a = timezone.find(part => part.type === 'timeZoneName')) === null || _a === void 0 ? void 0 : _a.value;
        return timeZoneName !== null && timeZoneName !== void 0 ? timeZoneName : '';
    }
    parse(state) {
        return parseString(state, getTimeZoneAbbreviations(), null, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return false;
    }
    get displayMonth() {
        return false;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return true;
    }
}
class Timezone {
    render(date) {
        var _a, _b;
        return (_b = (_a = date.timezone) === null || _a === void 0 ? void 0 : _a.timezone_id) !== null && _b !== void 0 ? _b : Intl.DateTimeFormat().resolvedOptions().timeZone;
    }
    parse(state) {
        return parseString(state, timezones.map((t) => t.timezone_id), (value) => {
            const timezone = value.toLowerCase();
            state.date.timezone = timezones.find((value) => value.timezone_id.toLowerCase() === timezone);
        }, defaultParseError(state));
    }
    get displayHours() {
        return false;
    }
    get displayMinutes() {
        return false;
    }
    get displaySeconds() {
        return false;
    }
    get displayMilliseconds() {
        return false;
    }
    get displayMicroseconds() {
        return false;
    }
    get displayDate() {
        return false;
    }
    get displayMonth() {
        return false;
    }
    get displayYear() {
        return false;
    }
    get displayTimezone() {
        return true;
    }
}
export class DateFormatString {
    constructor(dateFormatString) {
        this.formats = {
            // timezone: not part of javascript Date, get from Intl default, store separate
            e: () => new Timezone(),
            // day of month: 01-31
            d: () => new DaySelection('date', true, null, { displayDate: true }, (state) => {
                return parsePrefixedNumber(state, 2, (v) => state.date.date = v, defaultParseError(state));
            }),
            // day of month: 1-31
            j: () => new DaySelection('date', false, null, { displayDate: true }, (state) => {
                return parseNumber(state, 1, 31, (v) => state.date.date = v, defaultParseError(state));
            }),
            // day in the week Sun to Sat (always English)
            D: () => new DayStringSelection('dayOfWeek', 'Sun|Mon|Tue|Wed|Thu|Fri|Sat'.split('|'), { displayDate: true, displayYear: true, displayMonth: true }),
            // day in the week Sunday to Saturday (always English)
            l: () => new DayStringSelection('dayOfWeek', 'Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday'.split('|'), { displayDate: true, displayYear: true, displayMonth: true }),
            // day in the week 1-7
            N: () => new DayStringSelection('dayOfWeek', '1234567'.split(''), { displayDate: true, displayYear: true, displayMonth: true }),
            // day in the week 0-6
            w: () => new DayStringSelection('dayOfWeek', '0123456'.split(''), { displayDate: true, displayYear: true, displayMonth: true }),
            // day suffix: th, rd, nd (always English)
            S: () => new DaySuffix(),
            // count day of the year january 1st = 0, january 2nd = 1, etc.
            z: () => new DayOfTheYear(),
            // week number of the year
            W: () => new WeekNumber(),
            // month as English name: January - December
            F: () => new DayStringSelection('month', '|January|February|March|April|May|June|July|August|September|October|November|December'.split('|'), { displayMonth: true }),
            // month as English name: Jan - Dec
            M: () => new DayStringSelection('month', '|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec'.split('|'), { displayMonth: true }),
            // month: 01-12
            m: () => new DaySelection('month', true, null, { displayMonth: true }, (state) => {
                return parsePrefixedNumber(state, 2, (v) => state.date.month = v, defaultParseError(state));
            }),
            // month: 1-12
            n: () => new DaySelection('month', false, null, { displayMonth: true }, (state) => {
                return parseNumber(state, 1, 12, (v) => state.date.month = v, defaultParseError(state));
            }),
            // number of days in month: 28, 29, 30 or 31
            t: () => new NumberOfDaysInMonth(),
            // 1: is leap year, 0: is not leap year
            L: () => new DaySelection('resolvedYear', false, (year) => ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) ? '1' : '0', {
                displayYear: true
            }, (state) => {
                return parseString(state, ['0', '1'], null, defaultParseError(state));
            }),
            // year matches to the week of the date according ISO
            o: () => new WeekYear(),
            // year written as 4 digits
            Y: () => new DaySelection('resolvedYear', false, null, { displayYear: true }, (state) => {
                return parsePrefixedNumber(state, 4, (v) => { state.date.year = v; }, defaultParseError(state));
            }),
            // year written, but only the last 2 digits
            y: () => new DaySelection('resolvedYear', true, (input) => { return String(input).substring(String(input).length - 2); }, { displayYear: true }, (state) => {
                const century = state.date.resolvedYear - state.date.resolvedYear % 100;
                return parsePrefixedNumber(state, 2, (v) => state.date.year = String(century + Number(v)), defaultParseError(state));
            }),
            // am or pm
            a: () => new IsAmOrPm('am', 'pm'),
            // AM or PM
            A: () => new IsAmOrPm('AM', 'PM'),
            // Swatch beat time (split day in exact 1000 beats), 000-999
            B: () => new SwatchTime(),
            // hours 1-12
            g: () => new DaySelection('resolvedHours', false, (input) => {
                input %= 12;
                if (input === 0) {
                    return 12;
                }
                return input;
            }, {
                displayHours: true
            }, (state) => {
                const amOrPm = state.date.resolvedHours - state.date.resolvedHours % 12;
                return parseNumber(state, 1, 12, (v) => state.date.hours = String(amOrPm + Number(v)), defaultParseError(state));
            }),
            // hours 01-12
            h: () => new DaySelection('resolvedHours', true, (input) => {
                input %= 12;
                if (input === 0) {
                    return 12;
                }
                return input;
            }, {
                displayHours: true
            }, (state) => {
                const amOrPm = state.date.resolvedHours - state.date.resolvedHours % 12;
                return parseNumber(state, 1, 12, (v) => state.date.hours = String(amOrPm + Number(v)), defaultParseError(state));
            }),
            // hours 0-23
            G: () => new DaySelection('resolvedHours', false, null, {
                displayHours: true
            }, (state) => {
                return parseNumber(state, 0, 23, (v) => state.date.hours = v, defaultParseError(state));
            }),
            // hours 00-23
            H: () => new DaySelection('resolvedHours', true, null, {
                displayHours: true
            }, (state) => {
                return parsePrefixedNumber(state, 2, (v) => state.date.hours = v, defaultParseError(state));
            }),
            // minutes 00-59
            i: () => new DaySelection('resolvedMinutes', true, null, { displayMinutes: true }, (state) => {
                return parsePrefixedNumber(state, 2, (v) => state.date.minutes = v, defaultParseError(state));
            }),
            // seconds 00-59
            s: () => new DaySelection('resolvedSeconds', true, null, { displaySeconds: true }, (state) => {
                return parsePrefixedNumber(state, 2, (v) => state.date.seconds = v, defaultParseError(state));
            }),
            // microseconds 000000-999000. Date has no microseconds, so we padd it with 3 zeroes
            u: () => new DaySelection('milliseconds', false, (input) => String(input * 1000).padStart(6, '0'), {
                displayMilliseconds: true
            }, (state) => {
                return parsePrefixedNumber(state, 6, (v) => state.date.microseconds = v, defaultParseError(state));
            }),
            // milliseconds: 000-999
            v: () => new DaySelection('milliseconds', false, (input) => String(input).padStart(3, '0'), {
                displayMilliseconds: true
            }, (state) => {
                return parsePrefixedNumber(state, 6, (v) => state.date.milliseconds = v, defaultParseError(state));
            }),
            // is DST applied or not
            I: () => new IsDst(),
            // Timezone offset '+2000'
            O: () => new DaySelection('timezoneOffset', false, (offset) => {
                const absOffsetHours = Math.floor(Math.abs(offset) / 60);
                const absOffsetMinutes = Math.abs(offset) % 60;
                const sign = offset <= 0 ? '+' : '-';
                const formattedOffset = sign +
                    String(absOffsetHours).padStart(2, '0') +
                    String(absOffsetMinutes).padStart(2, '0');
                return formattedOffset;
            }, {
                displayTimezone: true
            }),
            // Timezone offset '+20:00'
            P: () => new DaySelection('timezoneOffset', false, (offset) => {
                const absOffsetHours = Math.floor(Math.abs(offset) / 60);
                const absOffsetMinutes = Math.abs(offset) % 60;
                const sign = offset <= 0 ? '+' : '-';
                const formattedOffset = sign +
                    String(absOffsetHours).padStart(2, '0') +
                    ':' +
                    String(absOffsetMinutes).padStart(2, '0');
                return formattedOffset;
            }, {
                displayTimezone: true
            }),
            // Timezone offset '+20:00' | 'Z'
            p: () => new DaySelection('timezoneOffset', false, (offset) => {
                if (offset === 0) {
                    return 'Z';
                }
                const absOffsetHours = Math.floor(Math.abs(offset) / 60);
                const absOffsetMinutes = Math.abs(offset) % 60;
                const sign = offset <= 0 ? '+' : '-';
                const formattedOffset = sign +
                    String(absOffsetHours).padStart(2, '0') +
                    ':' +
                    String(absOffsetMinutes).padStart(2, '0');
                return formattedOffset;
            }, {
                displayTimezone: true
            }),
            // timezone offset in minutes
            Z: () => new DaySelection('timezoneOffset', false, null, {
                displayTimezone: true
            }),
            // unix timestamp
            U: () => new DaySelection('timezoneOffset', false, null, {
                displayDate: true,
                displayMonth: true,
                displayYear: true,
                displayHours: true,
                displayMinutes: true,
                displaySeconds: true
            }, (state) => {
                const regex = /^[0-9]+/;
                const match = state.bytesToRead.match(regex);
                if (!match) {
                    defaultParseError(state)(['An integer']);
                    return state;
                }
                const number = Number(match[0]);
                state.bytesToRead = state.bytesToRead.substring(match[0].length);
                if (match[0] === String(number)) {
                    state.date = PhpDate.createFromDate(new Date(Number(number)));
                }
                else {
                    defaultParseError(state)(['An integer']);
                }
                return state;
            }),
            // timezone abbreviation
            T: () => new TimezoneAbbreviation(),
        };
        let nextIsLiteral = false;
        this.dateFormat = [];
        for (let char of dateFormatString.split('')) {
            if (nextIsLiteral) {
                this.dateFormat.push(new CharacterConstant(char));
                nextIsLiteral = false;
                continue;
            }
            if (char === '\\') {
                nextIsLiteral = true;
                continue;
            }
            if (char === 'c') {
                this.appendRegex('Y-m-d\\TH:i:sP');
                continue;
            }
            if (char === 'r') {
                this.appendRegex('D, d M y H:i:s O');
                continue;
            }
            if (Object.hasOwnProperty.call(this.formats, char)) {
                this.dateFormat.push(this.formats[char]());
            }
            else {
                this.dateFormat.push(new CharacterConstant(char));
            }
        }
    }
    convertToString(date) {
        return this.dateFormat.map((d) => d.render(date)).join('');
    }
    createFromString(input, date = PhpDate.createFromDate(), timezone = null) {
        let state = {
            bytesToRead: input,
            date,
            timezone,
        };
        this.dateFormat.forEach((d) => {
            state = d.parse(state);
        });
        if (state.bytesToRead !== '') {
            warning('Trailing data after parsing: ' + state.bytesToRead);
        }
        return state.date;
    }
    appendRegex(regex) {
        const child = new DateFormatString(regex);
        this.dateFormat.push(...child.dateFormat);
    }
    get displayHours() {
        return this.dateFormat.some((v) => v.displayHours);
    }
    get displayMinutes() {
        return this.dateFormat.some((v) => v.displayMinutes);
    }
    get displaySeconds() {
        return this.dateFormat.some((v) => v.displaySeconds);
    }
    get displayMilliseconds() {
        return this.dateFormat.some((v) => v.displayMiliseconds);
    }
    get displayMicroseconds() {
        return this.dateFormat.some((v) => v.displayMicroseconds);
    }
    get displayDate() {
        return this.dateFormat.some((v) => v.displayDate);
    }
    get displayMonth() {
        return this.dateFormat.some((v) => v.displayMonth);
    }
    get displayYear() {
        return this.dateFormat.some((v) => v.displayYear);
    }
    get displayTimezone() {
        return this.dateFormat.some((v) => v.displayTimezone);
    }
}
