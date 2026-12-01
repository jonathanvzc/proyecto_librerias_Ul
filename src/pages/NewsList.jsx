import { useContext, useState } from 'react'
import { Checkbox, SimpleGrid, Stack } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { NewsContext } from '../context/ContextProvider'
import { CardNew } from '../components/CardNew'

const categories = [
  { value: 'technology', label: 'Tecnología' },
  { value: 'sports', label: 'Deporte' },
  { value: 'health', label: 'Salud' },
  { value: 'economy', label: 'Economia' },
  { value: 'entertainment', label: 'Entretenimiento' },
]

export const NewsList = () => {
  const { state, dispatch } = useContext(NewsContext)
  const [filters, setFilters] = useState([])

  const handleFilters = (event) => {
    const { checked, value } = event.currentTarget
    const nextFilters = checked
      ? [...filters, value]
      : filters.filter((filter) => filter !== value)

    setFilters(nextFilters)
    dispatch({ type: 'GET_NEWS', payload: nextFilters })
  }

  return (
    <>
      <Stack direction='row' wrap='wrap' spacing={4} px={4} pt={4}>
        {categories.map(({ value, label }) => (
          <Checkbox
            key={value}
            id={value}
            value={value}
            isChecked={filters.includes(value)}
            onChange={handleFilters}
          >
            {label}
          </Checkbox>
        ))}
      </Stack>

      <SimpleGrid
        spacing={9}
        p={10}
        templateColumns='repeat(auto-fill, minmax(500px, 1fr))'
      >
        {state.newsList.map((news) => (
          <Link to={`/news/${news.id}`} key={news.id}>
            <CardNew news={news} />
          </Link>
        ))}
      </SimpleGrid>
    </>
  )
}