
import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'

const Heder = () => {
    return (
        <>
            <div className="py-2.5 bg-primary text-white font-sans">
                <Container>
                    <Flex className={"justify-between font-medium text-[13px]"}>
                        <div className="">
                            <h3>EN · USD $</h3>
                        </div>
                        <div className="">
                            <h3>Free shipping on orders over $75  —  The Linen Edit is here</h3>
                        </div>
                        <div className="">
                            <h3>Track order   ·   Help</h3>
                        </div>
                    </Flex>
                </Container>
            </div>

        </>
    )
}

export default Heder