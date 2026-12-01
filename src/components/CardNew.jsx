import { Card, CardBody, Heading, Image, Text } from '@chakra-ui/react'

export const CardNew = ({ news }) => {
  return (
    <Card
      direction={{ base: 'column', sm: 'row' }}
      overflow='hidden'
      variant='outline'
      h='full'
    >
      <Image
        src={news.imageURL}
        alt={news.title}
        objectFit='cover'
        w={{ base: '100%', sm: '40%' }}
        h={{ base: '180px', sm: 'auto' }}
      />

      <CardBody>
        <Heading as='h2' size='md'>{news.title}</Heading>
        <Text mt={2}>{news.previewText}</Text>
      </CardBody>
    </Card>
  )
}