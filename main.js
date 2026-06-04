// let name = 'Franchina';
// let number = 3405556700;

let name;
let number;
let check = Number(prompt(`Premi 1 se vuoi aggiungere un contatto\nPremi 2 se vuoi modificare un contatto`))
let rubrica = {
    listaContatti: [
        {name: 'Valentina' , number: 3420021458},
        {name: 'Andrea' , number: 3420021555},
        {name: 'Francuzzo' , number: 3420021158},
        
    ],
    
    showAllContacts: function(){
        this.listaContatti.forEach(contatto => {
            console.log(`${contatto.name}: ${contatto.number}`);
            
        })
    },
    
    showContact: function(nome){
        let contatto = this.listaContatti.find(contatto => contatto.name == name)
        if(contatto){
            console.log(`CONTATTO TROVATO! ${contatto.name}: ${contatto.number}`);
            
        }else{
            console.log(`CONTATTO...NON TROVATO`);
        }
        
    },
    
    removeAddContacts: function(nome, numero){
        let contatto = this.listaContatti.find(contatto => contatto.name == nome)
        let index = this.listaContatti.indexOf(contatto);
        if(contatto){
            this.listaContatti.splice(index, 1)
            console.log(`Contatto...eliminato :(`);
            
        }else{
            this.listaContatti.push({name: nome, number: numero})
            console.log(`Contatto...aggiunto!`);
            
        }
    },
    
    editContact: function(nome, newNumber){
        let contatto = this.listaContatti.find(contatto => contatto.name == nome)
        if(contatto){
            console.log('Contatto...modificato!');
            contatto.number = newNumber;
        }else{
            console.log('Contatto...non trovato');
            
        }
        
    }
    
}

// rubrica.showAllContacts()
// rubrica.showContact(`Franchino`)
// rubrica.removeAddContacts(name, number)
// rubrica.showAllContacts()
// rubrica.editContact('Valentina', 3406646587)
// rubrica.showAllContacts()

rubrica.showContact(name)
switch (check) {
    case 1:
        name = prompt(`Inserisci il nominativo del contatto`)
        number = prompt(`Inserisci il numero del contatto`)
        rubrica.removeAddContacts(name, number)
        break;
    case 2:
        name = prompt(`Inserisci il nominativo del contatto`)
        number = prompt(`Inserisci il numero del contatto`)
        rubrica.editContact(name, number)
        }

        rubrica.showAllContacts()