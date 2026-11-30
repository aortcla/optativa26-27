export default function Pie(){

    return (
        <footer>
            <p>© 2º DAW {calculaAño()}</p>
        </footer>
    );

}

function calculaAño(){
    return new Date().getFullYear();
}