import { Lead } from "../../models/Lead";

export interface IObserver {
    update(lead: Lead): void;
}