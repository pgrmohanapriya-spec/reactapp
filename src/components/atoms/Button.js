function Button({ text, onClick,apple }) {
    return (
        <button onClick={onClick}>
            {text}
        </button>
    );
    // return(
    //     <button onClick={onclick}>
    //         {apple}
    //     </button>
    // );
}

export default Button;