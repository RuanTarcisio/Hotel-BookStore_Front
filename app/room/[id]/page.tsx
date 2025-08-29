import Reservation from "@/components/Reservation";
import { useAuthStore } from "@/contexts/AuthStore";
import Image from "next/image";
import { TbArrowsMaximize, TbUsers } from "react-icons/tb";

const getReservationsData =  async() => {
  const res = await fetch(`http://localhost:8080/v1/reservation`, {
    next: {
      revalidate: 0,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch reservation data");
  }
  return res.json();
}

const getRoomData = async (id: number) => {
  const res = await fetch(`http://localhost:8080/v1/rooms/${id}`, {
    next: {
      revalidate: 0,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch room data");
  }
  return await res.json();
};

const RoomDetails = async ({ params }: { params: { id: number } }) => {
  const { id } = await params;
  const roomData = await getRoomData(id);
  const reservationsData = await getReservationsData();


  return (
    <section className="min-h-[80vh]">
      <div className="container mx-auto py-8">
        <div className="flex flex-col lg:flex-row lg:gap-12 h-full">
          {/* imb & txt */}
          <div className="flex-1">
            {/* image */}
            <div className="relative h-[360px] lg:h-[420px] mb-8">
              <Image
                src={roomData.urlImage}
                fill
                alt=""
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col mb-8">
              {/* title e price */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="h3">{roomData.title}</h3>
                <p className="h3 font-secondary font-medium text-accent">
                  R${roomData.price}
                  <span className="text-base text-secondary">/ noite</span>
                </p>
              </div>
              {/* info */}
              <div className="flex items-center gap-8 mb-4">
                <div className="flex items-center gap-2">
                  <div className="text-2xl text-accent">
                    <TbArrowsMaximize />
                  </div>
                  <p className="">{roomData.size} m <sup>2</sup></p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-2xl text-accent">
                    <TbUsers />
                  </div>
                  <p className="">{roomData.capacity} Pessoas</p>
                </div>
              </div>
              <p className="">{roomData.description}</p>
            </div>
          </div>
          {/* reservation */}
          <div className="w-full lg:max-w-[360px] h-max">
            <Reservation reservations={reservationsData}/>          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomDetails;
