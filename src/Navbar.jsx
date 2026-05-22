import useMediaQuery from './useMediaQuery'
export default function Navbar() {
  const isMobile = useMediaQuery('(max-width: 768px)')
    
  return (
    <>
    {isMobile ? <div>mobile hamburger</div> : <div>desktop full links</div>}
    </>
  );
}