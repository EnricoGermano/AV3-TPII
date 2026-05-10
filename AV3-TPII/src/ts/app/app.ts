import Processo from "../abstracoes/processo";
import CadastroAcomodacoes from "../processos/cadastroAcomodacoes";
import Principal from "../processos/principal";

console.clear()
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
`)

let processo: Processo
let execucao: Boolean = true

processo = new CadastroAcomodacoes()
processo.processar()

while (execucao) {
    processo = new Principal()
    processo.processar()
    execucao = processo.Execucao
}