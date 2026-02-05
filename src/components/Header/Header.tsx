import Dream11Logo from "/img/dream11-logo.png";
import MicrosoftLogo from "/img/microsoft-logo.png";
// import BizmetricLogo from "/img/bm_logo.webp";

export function Header() {
    return (
        <header className="bg-gradient-to-r from-sky-950 from-10% via-slate-800 via-30% to-cyan-600 to-90% px-4 bg-cover bg-no-repeat h-20 min-h-20 max-w-[100%] text-xs md:text-base sticky top-0 z-50" id="header">
           <div className="min-h-20 flex items-center justify-between" id="header-container">
                <div id="header-container__logo" className="flex items-center text-white gap-2">
                  <img src={Dream11Logo} alt="Bizmetric logo" className="pr-4 mr-2 border-r-2 h-14" />
                  <span className="text-2xl">Customer Service Insights</span>
                </div>
                <div id="header-container-powered-by__items" className="flex items-center">
                    <p className="pr-2 text-white items-center text-lg hidden md:block">powered by: </p>
                    <img src={MicrosoftLogo} alt="microsoft" className="max-h-8 pr-2 hidden md:block" loading="lazy" />
                </div>
            </div>
        </header>
    )
}