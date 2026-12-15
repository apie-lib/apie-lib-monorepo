export interface Timezone {
    dst: boolean;
    offset: number;
    timezone_id: string;
    abbreviation: string;
}
/**
 * Generated with generate-timezones.php in PHP version 8.1.26.
 */
export declare const timezones: Array<Timezone>;
