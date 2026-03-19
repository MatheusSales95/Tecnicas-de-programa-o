import { Lead } from "../../models/Lead";

export interface ILeadState {
    next(lead: Lead): void;
    cancel(lead: Lead): void;
    getNome(): string;
}