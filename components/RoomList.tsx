"use client";

import Image from "next/image";

import Link from "next/link";

import { useEffect, useState } from "react";

import { FaStar, FaStarHalf } from "react-icons/fa";

const RoomList = ({ rooms }: { rooms: any }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {rooms.map((room: any) => {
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
            <div className="h-[134px] bg-pink-200">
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
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RoomList;
