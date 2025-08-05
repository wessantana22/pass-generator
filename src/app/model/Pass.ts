import CharIds from "./CharIds";
import CharOption from "./CharOption";

export default class Pass{

    static hasNumber(id:string, opcoes:CharOption[]){
        const opcao = opcoes.find(o => o.id === id)
        return opcao?.value
    }
    static generatePass(size:number, opcoes:CharOption[]){
        let possibelChar = "";

        if(Pass.hasNumber(CharIds.NUMBERS, opcoes)){
            possibelChar+="0123456789";
        }

        if(Pass.hasNumber(CharIds.UPPER, opcoes)){
            possibelChar+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }

        if(Pass.hasNumber(CharIds.LOWER, opcoes)){
            possibelChar+="abcdefghijklmnopqrstuvwxyz";
        }

        if(Pass.hasNumber(CharIds.SPECIALS, opcoes)){
            possibelChar+="!@#$%&*()?.,:;";
        }

        let pass = "";

        for(let i = 0; i < size; i++){
            const a = Math.floor(Math.random()*possibelChar.length)
            pass += possibelChar.charAt(a);
        }

        return pass;
    }
}