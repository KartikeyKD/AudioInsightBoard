import DreamLoader from "../../../public/gifs/spin-logo.gif";

const Loader = () => {
    return (
        <div id="loader" className="flex flex-col items-center justify-center">
            <img src={DreamLoader} height="128" width="128"/>
            <div>Loading...</div>
        </div>
    )
}

export default Loader;