function Connexion({ estConnecte }){

    return(
        <>
           <h2>Bienvenue sur l'application React ! </h2>
           
           {estConnecte || <p>Vous êtes connecté.</p>}
           {!estConnecte || <p>Vous êtes déconnecté.</p>}
        </>
    );
}

export default Connexion;