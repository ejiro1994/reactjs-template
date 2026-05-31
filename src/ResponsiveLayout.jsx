import useMediaQuery from './useMediaQuery'
export default function ResponsiveLayout(){
   const matches =  useMediaQuery('(max-width: 750px)')


    return <div>
        {matches ? <div>mobile</div> : <div>desktop</div>}
    </div>
}