function Message({nom="invite"}) {
    


        return(
            <>
            <p>Bienvenue sur l'application React, {nom} !</p>
            {
            (nom === "Admine") &&
                <p>Vous êtes l'administrateur de l'application.</p>
            }
           </>
        );
   

   
}

export default Message;