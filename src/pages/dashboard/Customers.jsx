import {
  CustomersDropdown,
  CustomersMessage,
  CustomersOptions,
  CustomersPencil,
  CustomersStar,
  RightArrow,
} from "../../components/Icons";
import avatar5 from "../../assets/avatar/Avatar5.png";
import avatar1 from "../../assets/avatar/Avatar1.png";
import avatar6 from "../../assets/avatar/Avatar6.png";
import avatar7 from "../../assets/avatar/Avatar7.png";
import { BsThreeDotsVertical } from "react-icons/bs";

const Customers = () => {
  const customers = [
    {
      image: avatar5,
      name: "Chris Friedkly",
      title: "Supermarket Villanova",
    },
    {
      image: avatar1,
      name: "Maggie Johnson",
      title: "Oasis Organic Inc.",
    },
    {
      image: avatar6,
      name: "Gael Harry",
      title: "New York Finest Fruits",
    },
    {
      image: avatar7,
      name: "Jenna Sullivan",
      title: "Walmart",
    },
  ];

  return (
    <section className="flex min-h-full grow max-w-120 sm:max-w-full lg:max-w-full xl:min-w-120 flex-col gap-4 rounded-2xl bg-white py-5 text-black">
      {/* heading */}
      <div className="flex h-6 items-center justify-between px-6">
        <h1 className="lg:text-lg font-semibold">Customers</h1>

        <span className="text-dark-grey cursor-pointer text-sm flex h-4 items-center gap-1">
          Sort by Newest <CustomersDropdown />
        </span>
      </div>

      {/* customer list */}

      <div className="flex h-full w-full flex-col items-center px-2">
        {customers?.length > 0
          ? customers?.map((item) => {
              return (
                <div
                  key={item?.name}
                  className="group hover:bg-light-orange flex h-16.5 w-full cursor-pointer items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex gap-3">
                    <img src={item?.image} alt="customer" />

                  <div className="flex h-8.5 lg:w-69 xl:w-50 flex-col items-start gap-0.5">
                    <h3 className="text-sm font-semibold">{item?.name}</h3>
                    <h4 className="text-dark-grey text-xs">
                      {item?.title}
                    </h4>
                  </div>
                  </div>

                  <div className="hidden h-9 w-44 items-center gap-3 lg:group-hover:flex">
                    <div className="flex h-full w-29 items-center gap-1">
                      <div className="flex h-9 w-9 items-center justify-center">
                        <CustomersMessage />
                      </div>
                      <div className="flex h-9 w-9 items-center justify-center">
                        <CustomersStar />
                      </div>
                      <div className="flex h-9 w-9 items-center justify-center">
                        <CustomersPencil />
                      </div>
                    </div>

                    <div className="bg-dark-orange w-6 -rotate-90 border opacity-20" />

                    <div className="flex h-9 w-9 items-center justify-center">
                      <CustomersOptions />
                    </div>
                  </div>

                  <BsThreeDotsVertical className="block lg:hidden" />
                </div>
              );
            })
          : null}
      </div>

      {/* all customers button */}
      <div className="h-4 px-6">
       <button className="flex cursor-pointer items-center gap-1 text-sm text-dark-orange">
         All customers <RightArrow/>
       </button>
      </div>
    </section>
  );
};

export default Customers;
