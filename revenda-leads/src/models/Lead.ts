import { ILeadState } from "../core/states/LeadState";
import { ContatoInicialState } from "../core/states/ConcreteStates";
import { IObserver } from "../core/observers/Observer";

export class Lead {
    public id: string;
    public nomeCliente: string;
    public telefone: string;
    public origem: string;
    public veiculoInteresse: string;
    public status: string;
    public estagio: string;
    private state: ILeadState;
    private observers: IObserver[] = [];

    constructor(data: any) {
        this.id = data.id;
        this.nomeCliente = data.nomeCliente;
        this.telefone = data.telefone; 
        this.origem = data.origem; 
        this.veiculoInteresse = data.veiculoInteresse; 
        this.status = "Aberto"; 
        this.state = new ContatoInicialState();
        this.estagio = this.state.getNome();
    }

    addObserver(observer: IObserver) {
        this.observers.push(observer);
    }

    private notify() {
        this.observers.forEach(obs => obs.update(this));
    }

    setState(state: ILeadState) {
        if (this.status.startsWith("Finalizado")) {
            throw new Error("Uma lead finalizada não pode continuar avançando na negociação ");
        }
        this.state = state;
        this.estagio = state.getNome();
        this.status = "Em negociação"; 
        this.notify(); 
    }

    avancar() {
        this.state.next(this);
    }
}