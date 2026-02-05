import Alert from "../Alert/Alert";
import Loader from "../Loader/Loader";

export default function Card({children, isFailed, isLoading}: {children: JSX.Element, isFailed: boolean, isLoading: boolean}) {
    return (
        <>
            <div className='w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden'>
            <div className={`flex flex-col h-[85%] justify-center ${(isLoading ||isFailed )? 'items-center' : ''}`}>
                <div className='w-1/2 max-w-1/2 min-h-64 max-h-64 bg-white bordertext-gray-900 border border-gray-200 rounded-lg overflow-hidden'>
            
                    <div className="font-semibold text-gray-900 border-b p-2">
                        <h2>Customer Sentimental Analysis</h2>
                    </div>
                    <div className={`flex flex-col h-[85%] justify-center ${(isLoading || isFailed )? 'items-center' : ''}`}>
                        {isLoading ?  <Loader /> : isFailed ? <Alert /> : children}
                    </div> 
                </div>
            </div>
        </div>
        </>
    )
}
