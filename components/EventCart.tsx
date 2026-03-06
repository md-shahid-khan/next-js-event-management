
import { EventItems } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const EventCart = ({ title, image, location, slug, time, date }: EventItems) => {
    return (
        <Link href={`/event/${slug}`} id='event-card'>
            <Image
                className='h-75 w-full rounded-lg object-cover'
                src={image} alt='event thumnail' width={410} height={300}></Image>
            <div className="flex flex-row gap-2">
                <Image src={"/icons/pin.svg"} alt='location-icon' width={14} height={14} />
                <p className="">{location}</p>
            </div>
            <h3 className="">{title}</h3>
            <div className="datetime">
                <div className="flex flex-row gap-2">
                    <Image src={"/icons/calendar.svg"} alt='date-icon' width={14} height={14} />
                    <p className="">{date}</p>
                </div>
                <div className="flex flex-row gap-2">
                    <Image src={"/icons/clock.svg"} alt='date-icon' width={14} height={14} />
                    <p className="">{time}</p>
                </div>
            </div>
        </Link>
    )
}

export default EventCart