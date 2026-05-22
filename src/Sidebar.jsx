import useMediaQuery from './useMediaQuery'
export default function Sidebar() {
    const isMobile =  useMediaQuery('(max-width: 768px)')
    return (
        <>
            {!isMobile && <div>sidebar</div>}
        </>
    );
}