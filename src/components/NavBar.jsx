import {
  Box,
  Flex,
  IconButton,
  Img,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react'
import { MoonIcon, SunIcon } from '@chakra-ui/icons'
import { Link } from 'react-router-dom'

export const NavBar = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const background = useColorModeValue('#1ed4e1', '#2d3748')
  const foreground = useColorModeValue('gray.900', 'white')

  return (
    <Box as='nav' bg={background} color={foreground} px={4} py={3}>
      <Flex align='center' justify='space-between' wrap='wrap' gap={4}>
        <Img
          w='150px'
          src='https://media.ada-school.org/5fcd3ac12b22eab4d301d819/5fcd49a07ffe7b324996b784/ada-logo-cfdb7c7b-1791-408f-b5b4-240b22bd1653.png?version=2'
          alt='ada-logo'
        />

        <Flex align='center' wrap='wrap' gap={4}>
          <Link to='/'>Inicio</Link>
          <Link to='/news'>Noticias</Link>
          <Link to='/about'>About</Link>
          <IconButton
            type='button'
            aria-label={
              colorMode === 'light'
                ? 'Activar modo oscuro'
                : 'Activar modo claro'
            }
            onClick={toggleColorMode}
            icon={colorMode === 'light' ? <SunIcon /> : <MoonIcon />}
          />
        </Flex>
      </Flex>
    </Box>
  )
}