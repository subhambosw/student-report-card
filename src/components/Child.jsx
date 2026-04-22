const child = () => {
    const[count, setCount]=useState(0)

    const[chang3, setChange]=useState(0)



    useEffect(()=>{

        let interval =setInterval(() => {
            console.log('first')
        }, 1000);

    return(()=>{
        clearInterval(interval)
    })  

    },[])

}
export default app