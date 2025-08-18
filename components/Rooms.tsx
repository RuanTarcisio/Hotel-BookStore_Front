import React from 'react'
import RoomList from './RoomList'

const getRooms = async ()=>{
  const res = await fetch(`http://localhost:8080/v1/rooms`,{
    next: {
      revalidate: 0,
    },
  });
  return await res.json()
};

const Rooms = async () => {

  const rooms = await getRooms();

  return (
    <section className='container mx-auto'>
      <RoomList rooms={rooms}/>
    </section>
  )
}

export default Rooms
