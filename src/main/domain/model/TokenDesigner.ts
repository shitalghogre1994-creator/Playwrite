export default class TokenDesigner{

    private tokenName: string;
    private tokenType: string;
    private entity: string;
    private notes: string;
    private contextType: string;
    private entityName: string;

    getTokenName(){
        return this.tokenName;
    }

    setTokenName(value: string){
        this.tokenName = value;
    }

    getTokenType(){
        return this.tokenType;
    }

    setTokenType(value: string){
        this.tokenType = value;
    }

    getEntity(){
        return this.entity;
    }

    setEntity(value: string){
        this.entity = value;
    }

    getNotes(){
        return this.notes;
    }

    setNotes(value: string){
        this.notes = value;
    }

    getContextType(){
        return this.contextType;
    }

    setContextType(value: string){
        this.contextType = value;
    }

    getEntityName(){
        return this.entityName;
    }

    setEntityName(value: string){
        this.entityName = value;
    }
}