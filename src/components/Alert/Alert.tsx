import AlertIcon from "../../../public/svg/alert.svg" 
const Alert = () => {
    return (
        <div className="flex  gap-2">  
            <img src={AlertIcon} alt="alert icon" height={24} width={24}/>
            <div className="text-center leading-[4]">Something went wrong !!!</div>
        </div>
    )
}

export default Alert