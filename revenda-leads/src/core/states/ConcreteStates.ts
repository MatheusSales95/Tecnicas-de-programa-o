import { ILeadState } from "./LeadState";
import { Lead } from "../../models/Lead";

export class ContatoInicialState implements ILeadState {
    getNome = () => "Contato inicial";
    next(lead: Lead) { lead.setState(new EnviouPropostaState()); } 
    cancel(lead: Lead) { lead.status = "Finalizado sem venda"; }
}

export class EnviouPropostaState implements ILeadState {
    getNome = () => "Enviou proposta";
    next(lead: Lead) { lead.setState(new AguardandoRespostaState()); } 
    cancel(lead: Lead) { lead.status = "Finalizado sem venda"; }
}

export class AguardandoRespostaState implements ILeadState {
    getNome = () => "Aguardando resposta do cliente";
    next(lead: Lead) { lead.setState(new AguardandoPagamentoState()); } 
    cancel(lead: Lead) { lead.status = "Finalizado sem venda"; }
}

export class AguardandoPagamentoState implements ILeadState {
    getNome = () => "Aguardando pagamento";
    next(lead: Lead) { 
        lead.status = "Finalizado com venda"; 
    }
    cancel(lead: Lead) { lead.status = "Finalizado sem venda"; }
}