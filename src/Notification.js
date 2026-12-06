function Notification({ nombre }){

    return(
       <>
       <p>Mon Profile</p>

        {nombre > 0 && <span> {nombre} </span>}
       
 </>
    );
   
}
export default Notification;