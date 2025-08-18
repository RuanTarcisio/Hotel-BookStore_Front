"use client";

import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "./ui/tabs";

import { useEffect, useState } from "react";

import { FaStar, FaStarHalf } from "react-icons/fa";

const RoomList = ({ rooms }: { rooms: any }) => {
  const [roomType, setRoomType] = useState("all");
  const [filteredRooms, setFilteredRooms] = useState([]);

  useEffect(() =>{
    const filtered = rooms.filter((room: any) =>{
      return roomType === 'all' ? room : roomType === room.type;
    });
    setFilteredRooms(filtered);
  }, [roomType])
  console.log(filteredRooms)


  return (
    <section className="py-16 min-h-[90vh]">
      {/* image & title */}
      <div className="flex flex-col items-center">
        {/* image */}
        <div className="relative w-[82px] h-[20px]">
          <Image
            src={"/assets/heading-icon.svg"}
            fill
            alt=""
            className="object-cover"
          />
        </div>
        <h2 className="h2 mb-8">Nossos Quartos</h2>
      </div>

      {/* tabs */}
      <Tabs
        defaultValue="all"
        className="w-[240px] lg:w-[540px] h-[200px] lg:h-auto mb-8 mx-auto"
      >
        <TabsList className="w-full h-full lg:h-[46px] flex flex-col lg:flex-row">
          <TabsTrigger value="all" className="w-full h-full" onClick={() => setRoomType("all")}>
            All
          </TabsTrigger>
          <TabsTrigger value="single" className="w-full h-full" onClick={() => setRoomType("single")}>
            Single
          </TabsTrigger>
          <TabsTrigger value="double" className="w-full h-full" onClick={() => setRoomType("double")}>
            Double
          </TabsTrigger>
          <TabsTrigger value="extended" className="w-full h-full" onClick={() => setRoomType("extended")}>
            Extended
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* room list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room: any) => {
          return (
            <div key={room.roomId} className="p-2">
              <Link href={`/room/${room.roomId}`}>
                {/* Esta div é o contêiner direto e tem as classes necessárias. */}
                <div className="relative w-full h-[300px] overflow-hidden mb-6">
                  <Image
                    src={room.urlImage}
                    fill
                    priority
                    alt=""
                    className="object-cover"
                  />
                </div>
              </Link>
              <div className="h-[134px]">
                <div className="flex items-center justify-between mb-6">
                  <div className="">Capacity - {room.capacity} person</div>
                  <div className="flex gap-1 text-accent">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStarHalf />
                  </div>
                </div>
                <Link href={`/room/${room.roomId}`}>
                  <h3 className="h3">{room.title}</h3>
                </Link>
                <p className="h3 font-secondary font-medium text-accent mb-4">
                  R${room.price}{" "}
                  <span className="text-base text-secondary">/ noite</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RoomList;
