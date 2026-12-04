import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import herocopy from '@/public/Hero copy.png'
import heroimage from '@/public/Hero image.png'

const page = () => {
    return (
        <>
            <Container>
                <Flex>

                    <Image src={herocopy} width={600} height={680} alt='hero' />
                    <Image src={heroimage} width={600} height={680} alt='hero' />


                </Flex>
            </Container>
        </>
    )
}

export default page