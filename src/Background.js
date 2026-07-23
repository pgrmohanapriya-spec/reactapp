function Background() {

    function red() {
        document.body.style.backgroundColor = "red";
    }

    function green() {
        document.body.style.backgroundColor = "green";
    }

    function blue() {
        document.body.style.backgroundColor = "blue";
    }

    return (
        <>
            <h1>Background Color Changer</h1>

            <button onClick={red}>Red</button>
            <button onClick={green}>Green</button>
            <button onClick={blue}>Blue</button>
        </>
    );
}

export default Background;