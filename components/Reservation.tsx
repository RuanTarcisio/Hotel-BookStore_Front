"use client"

import { useAuthStore } from "@/contexts/AuthStore";
import React, { useState, useEffect } from "react"
import { format, isToday } from "date-fns"
import { Calendar } from "./ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react"
import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover"
import { cn } from "@/lib/utils"


const Reservation = ({ reservations }: { reservations: unknown }) => {

  const { isAuthenticated, loading, user, checkSession } = useAuthStore();
  const [checkInDate, setCheckInDate] = React.useState<Date>()
  const [checkOutDate, setCheckOutDate] = React.useState<Date>()


  console.log(isAuthenticated, user)
  return (
    <div>
      <div className="bg-tertiary h-[320px] mb-4">
        {/* top */}
        <div className="bg-accent py-4 text-center relative mb-2">
          <h4 className="h4 text-xl text-white">Book your room</h4>
          {/* triangle */}
          <div className="absolute -bottom-[8px] left-[calc(50%_-_10px)] w-0 h-0 border-l-[10px] border-l-transparent border-t-[8px] border-t-accent border-r-[10px] border-r-transparent"></div>
        </div>

        <div className="flex flex-col gap-4 w-full py-6 px-8">
          {/* check in */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size={"lg"}
                data-empty={!checkInDate}
                className="data-[empty=true]:text-muted-foreground w-full flex justify-start text-left font-semibold text-secondary"
              >
                <CalendarIcon />
                {checkInDate ? format(checkInDate, "PPP") : <span className="uppercase">Check In</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={checkInDate}
                onSelect={setCheckInDate}
                disabled={isPast-1}
              />
            </PopoverContent>
          </Popover>
          {/* check out */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size={"lg"}
                data-empty={!checkOutDate}
                className="data-[empty=true]:text-muted-foreground w-full flex justify-start text-left font-semibold text-secondary"
              >
                <CalendarIcon />
                {checkOutDate ? format(checkOutDate, "PPP") : <span className="uppercase">Check Out</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={checkOutDate}
                onSelect={setCheckOutDate}
                disabled={isPast}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

    </div>
  )
}

export default Reservation