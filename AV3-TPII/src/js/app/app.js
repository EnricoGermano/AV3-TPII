"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cadastroAcomodacoes_1 = __importDefault(require("../processos/cadastroAcomodacoes"));
const principal_1 = __importDefault(require("../processos/principal"));
console.clear();
console.log(`Bem-vindo(a) ao melhor sistema de gestão de clubes, hotéis e resorts do mundo, o Atlantis :)`);
console.log(`
                                                 .::;;::::.                                         
                                             .:;+++++++xxxxx+;.                                     
                                           .;;;::::::::::::;;;++.                                   
                                          :+:.................:;+;                                  
                                         :;:...................::;;                                 
                                        +:......................:::+:                               
                                      .+:.......................::::+:                              
                                      ;;:.......................::::++.                             
                                     .+;:::;;;++;;::.....:;+++++;:::+x:                             
                                     .+;:::::..:::::....::::::::;+;;;x:                             
                                     .+;:::::++;;;:::..:::;;;;++;;;;;x:                             
                                     :+;:::;;+++;;:::.::::;:+++++;:;;x;                             
                                     :+:..:::::::::::..:::::::::::::;x;                             
                                    .;+:......:..::....::::......:::;x;.                            
                                    .;;:........:::;:::;;:::.....:::;x+.                            
                                    .;;::.....::::;::;;;;;::::..::::;++.                            
                                    .::::::::::::::.....::::::::::;;;;;                    
                                    ..::::::::::;;;;::;;;;;;:::::;;;;;.. 
                                     .::::::::;++;:.. ....::++::::;:;;;. 
                                     ..::::..::;:;++:;:;;++;;:..:::;;:.
                                       .:::::::::::::::::;;:::.:::;;..         
                                        :;:::::::::.::::::::::::;;;;..
                                        .;;;::::::::::::::::::;;;+;:..
                                        :;;;::::::::.::::::;;++++;:. 
                                        .:;;;;;;::::::::::;;++++++;:. 
                                    ..:+;:;;;;;;;;;;;++++++++++++;;;+;.           
                                 .;+++: ;;::;;;++++++++++++++++;;;;;;xx+++;          
                         .  ..:++x++x:  ::::::;;;;+++++++++++;;;;;;:.+xxxxxx+;:          
                       ...:+++++xxxxx+. .::::::;;;;:::;;;;;;;;:::;: .xxxxxxxx+++:          
                   ..:;+++++++xxxxxxx+. .:::::::;;:::;;;::::::::. .xxxxxxxxxxx+++;         
                 :++++++++xxxxxxxxxxxx;  .:::::::::::::::::::...+xxxxxxxxxxxxxxx++++;        
                .;+++++++xxxxxxxxxxxxxxxxx;....::::::::::::....:+xxxxxxxxxxxxxxxxxxxx+++;:..        
               :+++xxxxxxxxxxxxxxxxxxxxxxxxxx++;:::........:;+xxxxxxxxxxxxxxxxxxxxxxxxxx+++;:       
              ++xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx+;.     
              ++xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx+.    
             ++xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx+:.  
            ;+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx+.  
           :+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx;..
           ;+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx:.
          :+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxxx+:
          :+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxXxxxxxxxx:
          ;xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxXXXxXXXXxx+
         :+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXXXXXxxx
         ;xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXXXXxXXXXXx
        :+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXXXXXXXXXxxx
        +xxxxxxxxxXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxXXXXXXXXXXXXXxxxxxX
       :xxxxxxxxxxXXX$$XXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXX$$XXXXXXxxXXXX
       +xxxxxxxxxxXXX$XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXX$$XXXXXXXXXxxx
      +xxxxxxxxxxXXXXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXx;+$$$XXXXXXXxxx
     +xxxxxxxxxXXXXXXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXx;;;;+XXXXXXXXXXX
    ;xxxxxxxxXXXXXX$$XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXx;;;;;;;xXXXXXXXXX
   :+xxxxxxxXXXXXX$$X;+xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXX+;;;;;;;;;XXXXXXXX
  :xxxxxxxxxXXXXX$$$;:;xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXx;;;;;;;;;;+XXXXXXX
  +xxxxxxXXXXXXXXXXX:.;xXxxxxXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXX;;;;;;;;;;;;;xxXXXX
 :xxxxxxxxXXXXXXXXX+..:+XXXxxXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXXX+;;;;;;;;;;;;;;;;+xX
`);
let processo;
let execucao = true;
processo = new cadastroAcomodacoes_1.default();
processo.processar();
while (execucao) {
    processo = new principal_1.default();
    processo.processar();
    execucao = processo.Execucao;
}
