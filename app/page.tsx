import EventCart from '@/components/EventCart'
import ExploreBtn from '@/components/ExploreBtn'

import { events } from '@/lib/constants'
import React from 'react'


const Home = () => {
  return (
    <section>
     <h1 className='text-center'>The Hub for Every Dev <br/> Event You can't Miss</h1>
     <p className="text-center mt-5">Hackathons, Meetup, and Conferences, All in one Place</p>
     <ExploreBtn/>
     <div className="mt-20 space-y-7">
      <h2 className="">Feature Events</h2>
      <ul className="events">
        {events.map((event)=> (
          <li className='list-none' key={event.title}>
            <EventCart {...event}/>
          </li>
        ))}
      </ul>
     </div>
     
    </section>
  )
}

export default Home