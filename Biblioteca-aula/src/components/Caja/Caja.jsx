export function Caja({titulo, children}){

    return (
        <section style={{border: "1px solid black"}}>
            <h2>{titulo}</h2>
            {children}
        </section>
    );

}