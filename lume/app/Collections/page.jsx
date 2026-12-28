import React from 'react'
import Productcart from '../(components)/Productcart'
import Container from '../(components)/Container'
import shoe from '@/public/shoe.png'

const CollectionsPage = () => {
    return (
        <div className="bg-bgprimary text-primary py-10 sm:py-16">
            <Container>
                <h1 className="font-serif text-3xl sm:text-5xl pb-8">Collections</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Productcart
                        imgsrc={shoe}
                        name="Cloud Runner Sneaker"
                        price="$150"
                        colorname="Footwear · 3 colors"
                        rating="4.9 (212)"
                    />
                </div>
            </Container>
        </div>
    )
}

export default CollectionsPage
