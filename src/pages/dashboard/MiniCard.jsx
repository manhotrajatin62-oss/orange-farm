import avatar1 from "../../assets/avatar/Avatar1.png" 

const MiniCard = ({item }) => {
  return (
    <section className={`flex flex-col grow justify-between w-38 ${item?.buyer ? "gap-2" : "gap-4"} rounded-2xl bg-white p-4 text-black`}>
        <h2 className='text-[#7D7D7D] text-sm font-semibold'>{item?.heading}</h2>

        <div className='flex flex-col'>
            <p className="font-semibold text-dark-orange">{item?.body}</p>
            <p className={`${item?.color === "grey" ? "text-dark-grey" : "font-bold text-[#FFA500]" } text-sm`}>{item?.subtitle}</p>
        </div>

        {
            item?.buyer && <div className='flex flex-col gap-0.5'>
                <img className="w-7" src={avatar1} alt="top buyer" />
                <p className="whitespace-nowrap font-semibold text-sm">Maggie Johnson</p>
                <p className="text-dark-grey text-xs">Oasis Organic Inc.</p>
        </div>
        }
    </section>
  )
}

export default MiniCard