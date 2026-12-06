function Button(props){
    return(
          <>
            <button style={{backgroundColor: props.couleur}}>
              
              {props.texte}
              
              </button>

          </>
    );
}
export default Button;