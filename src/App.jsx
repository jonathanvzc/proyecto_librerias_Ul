import { ChakraProvider, Container, Heading, Text } from '@chakra-ui/react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { NewsList } from './pages/NewsList'
import { NavBar } from './components/NavBar'
import { NewDetail } from './pages/NewDetail'
import { ContextProvider } from './context/ContextProvider'

function About() {
  return (
    <Container as='main' maxW='container.md' py={10}>
      <Heading as='h1' mb={4}>About</Heading>
      <Text>Ada News reúne noticias de distintas categorías.</Text>
    </Container>
  )
}

export const App = () => {
  return (
    <ChakraProvider>
      <ContextProvider>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/news' element={<NewsList />} />
            <Route path='/news/:id' element={<NewDetail />} />
            <Route path='/about' element={<About />} />
          </Routes>
        </BrowserRouter>
      </ContextProvider>
    </ChakraProvider>
  )
}