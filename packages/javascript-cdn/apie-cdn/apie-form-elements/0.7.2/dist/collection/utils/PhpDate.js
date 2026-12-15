import { timezones } from "./timezones";
export function maxDay(year, month) {
    if (month === null) {
        return 31;
    }
    if (month === 2) {
        if (year === null || ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))) {
            return 29;
        }
        return 28;
    }
    if ([1, 3, 5, 7, 8, 10, 12].includes(month)) {
        return 31;
    }
    return 30;
}
export function getUserTimezone() {
    const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone.toLowerCase();
    return timezones.find((value) => value.timezone_id.toLowerCase() === browserTimezone);
}
export class PhpDate {
    constructor(date, month, year, hours, minutes, seconds, microseconds, timezone) {
        this.date = date;
        this.month = month;
        this.year = year;
        this.hours = hours;
        this.minutes = minutes;
        this.seconds = seconds;
        this.microseconds = microseconds;
        this._date = undefined;
        this.prevDate = undefined;
        this._month = undefined;
        this.prevMonth = undefined;
        this._year = undefined;
        this.prevYear = undefined;
        this._hours = undefined;
        this.prevHours = undefined;
        this._minutes = undefined;
        this.prevMinutes = undefined;
        this._seconds = undefined;
        this.prevSeconds = undefined;
        this._microseconds = undefined;
        this.prevMicroseconds = undefined;
        if (typeof timezone === 'string') {
            timezone = timezone.toLowerCase();
            this.timezone = timezones.find((value) => value.timezone_id.toLowerCase() === timezone);
        }
        else {
            this.timezone = timezone;
        }
    }
    resolveNumberValue(resolvedName, prevName, currentName, minimum, maximum) {
        if (this[resolvedName] === undefined || this[prevName] !== this[currentName]) {
            const valueAsNumber = parseInt(String(this[currentName]), 10);
            if (valueAsNumber >= minimum && valueAsNumber <= maximum) {
                this[resolvedName] = valueAsNumber;
            }
            else {
                this[resolvedName] = null;
            }
        }
        return this[resolvedName];
    }
    get resolvedYear() {
        return this.resolveNumberValue('_year', 'prevYear', 'year', 1000, 9999);
    }
    get resolvedMonth() {
        return this.resolveNumberValue('_month', 'prevMonth', 'month', 1, 12);
    }
    get resolvedDate() {
        let daysInMonth = maxDay(this.resolvedYear, this.resolvedMonth);
        return this.resolveNumberValue('_date', 'prevDate', 'date', 1, daysInMonth);
    }
    get resolvedHours() {
        return this.resolveNumberValue('_hours', 'prevHours', 'hours', 0, 23);
    }
    get resolvedMinutes() {
        return this.resolveNumberValue('_minutes', 'prevMinutes', 'minutes', 0, 59);
    }
    get resolvedSeconds() {
        return this.resolveNumberValue('_seconds', 'prevSeconds', 'seconds', 0, 59);
    }
    get timezoneOffset() {
        if (this.timezone) {
            return String(this.timezone.offset);
        }
        const offset = this.toDate().getTimezoneOffset();
        const absOffsetHours = Math.floor(Math.abs(offset) / 60);
        const absOffsetMinutes = Math.abs(offset) % 60;
        const sign = offset <= 0 ? '+' : '-';
        const formattedOffset = sign +
            String(absOffsetHours).padStart(2, '0') +
            String(absOffsetMinutes).padStart(2, '0');
        return formattedOffset;
    }
    get resolvedMicroseconds() {
        return this.resolveNumberValue('_microseconds', 'prevMicroseconds', 'microseconds', 0, 999999);
    }
    toDate() {
        var _a, _b, _c, _d, _e, _f;
        const currentTime = new Date();
        const returnValue = new Date();
        returnValue.setFullYear((_a = this.resolvedYear) !== null && _a !== void 0 ? _a : currentTime.getFullYear(), ((_b = this.resolvedMonth) !== null && _b !== void 0 ? _b : currentTime.getMonth()) - 1, (_c = this.resolvedDate) !== null && _c !== void 0 ? _c : currentTime.getDate());
        returnValue.setHours((_d = this.resolvedHours) !== null && _d !== void 0 ? _d : currentTime.getHours(), (_e = this.resolvedMinutes) !== null && _e !== void 0 ? _e : currentTime.getMinutes(), (_f = this.resolvedSeconds) !== null && _f !== void 0 ? _f : currentTime.getSeconds(), this.resolvedMicroseconds ? (this.resolvedMicroseconds / 1000) : 0);
        return returnValue;
    }
    static createFromDate(d = new Date()) {
        return new PhpDate(String(d.getDate()), String(d.getMonth() + 1), String(d.getFullYear()), String(d.getHours()).padStart(2, '0'), String(d.getMinutes()).padStart(2, '0'), String(d.getSeconds()).padStart(2, '0'), String(d.getMilliseconds() * 1000).padStart(6, '0'), getUserTimezone());
    }
    get dayOfWeek() {
        if (this.year && this.month && this.date) {
            const d = new Date(this.resolvedYear, this.resolvedMonth, this.resolvedDate);
            return d.getDay();
        }
        return null;
    }
    get milliseconds() {
        const micro = this.resolvedMicroseconds;
        if (micro === null) {
            return '';
        }
        return String(Math.floor(micro / 1000)).padStart(3, '0');
    }
    set milliseconds(val) {
        this.microseconds = val + '000';
    }
    getValidFields() {
        let result = {};
        if (this.timezone) {
            result.timezone = true;
        }
        if (null !== this.resolvedMicroseconds) {
            result.microseconds = true;
            result.milliseconds = true;
        }
        if (null !== this.resolvedSeconds) {
            result.seconds = true;
        }
        if (null !== this.resolvedMinutes) {
            result.minutes = true;
        }
        if (null !== this.resolvedHours) {
            result.hours = true;
        }
        if (null !== this.resolvedYear) {
            result.year = true;
        }
        if (null !== this.resolvedMonth) {
            result.month = true;
        }
        if (null !== this.resolvedDate) {
            result.date = true;
        }
        return result;
    }
    isValid(selection) {
        const validFields = this.getValidFields();
        return !['date', 'month', 'year', 'hours', 'minutes', 'seconds', 'microseconds', 'milliseconds'].some((fieldName) => (selection['display' + fieldName[0].toUpperCase() + fieldName.substring(1)]
            && !validFields[fieldName]));
    }
}
window.PhpDate = PhpDate;
