import React from 'react'
import Link from "next/link";
import Image from "next/image";
interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({title,image}: Props) => {
    return (
        <div>
            <Link href={"/events/" } id="eventCard">
                <Image src={image} alt={title} width={410} height={410} className="poster" />
            </Link>
            <p className="title">{title}</p>
        </div>
    )
}
export default EventCard
