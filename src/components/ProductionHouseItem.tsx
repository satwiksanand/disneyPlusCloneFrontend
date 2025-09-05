type ProductionHouseItemProps = {
    imageSrc?: string;
    videoSrc?: string;
    name?: string;
}

function ProductionHouseItem({imageSrc, videoSrc, name}: ProductionHouseItemProps){
    return <div className={"relative border-gray-700 border-3 rounded-lg cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out group shadow-xl shadow-black"}>
        <img src={imageSrc} alt={name} className={"hover:scale-110 transition-all duration-300 ease-in-out z-[1] rounded-lg"}/>
        <video src={videoSrc} autoPlay loop playsInline className={"absolute top-0 invisible group-hover:visible rounded-lg z-0 opacity-50"}/>
    </div>
}

export default ProductionHouseItem;