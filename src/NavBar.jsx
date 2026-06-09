import useMediaQuery from './useMediaQuery'
export default function NavBar() {
    const isMobile = useMediaQuery('(max-width:768px)')

    return isMobile ? <div>hamburger</div> : <div>desktop</div>
}