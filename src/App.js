import ListeTaches from './ListeTaches';
import Connexion from './Connexion';
import Button from './Button';
import CompteurClass from './CompteurClass';
import Message from './Message';
import Notification from './Notification';

import './App.css';

function App() {

            const taches = [
              {id: 1,texte:"Ali"},
              {id: 2,texte:"Mohamed"},
              {id: 3,texte:"Bassim"}
             
            ];

  return (
    <div className="App">
      
      <Message nom="Ali" />
      <CompteurClass />
      <Button  couleur="yellow" texte="Cliquez-moi" />
      <Connexion estConnecte={true} />
      <ListeTaches items={taches} />
      <Notification nombre={0} />
    </div>
  );
}

export default App;
