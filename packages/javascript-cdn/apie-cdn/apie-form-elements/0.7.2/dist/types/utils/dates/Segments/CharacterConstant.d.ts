import { DateFormatSection } from "../DateFormatSection";
import { ParseState } from "../ParseState";
/**
 * Date format constant string
 */
export declare class CharacterConstant implements DateFormatSection {
    private character;
    constructor(character: string);
    render(): string;
    parse(state: ParseState): ParseState;
}
