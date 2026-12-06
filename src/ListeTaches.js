function ListeTaches({ items }){

    const listelement = items.map((taches) => { 
    
             return (
                     <table border="1"  key={taches.id}>
                              
                                  {taches.texte}
                     </table> 
                
            );
        } );
    
    return(
        <ul>
            {listelement}
        </ul>
      
    );
}
export default ListeTaches;