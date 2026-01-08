import { NewDealsPlus } from "../../components/Icons";

const NewDeals = () => {

    const deals = ["Fruit2Go", "Marshall's MKT", "CCNT", "Joana Mini-market", "Little Brazil Vegan", "Target", "Organic Place", "Morello's"]

  return (
    <section className="flex h-full w-88 grow flex-col gap-2 rounded-2xl bg-white p-5 text-black">
      <h1 className="h-10 pb-4 text-lg font-semibold">New Deals</h1>

      <div className="flex flex-wrap gap-2">

        {
            deals?.length > 0 ?
            deals?.map((item)=> (
                <div key={item} className="flex cursor-pointer items-center gap-2 h-11 rounded-2xl p-2 bg-light-orange">
                    <NewDealsPlus/>
                    <h3 className="text-xs">{item}</h3>
                </div>
            ))
            : null
        }

      </div>
    </section>
  );
};

export default NewDeals;
