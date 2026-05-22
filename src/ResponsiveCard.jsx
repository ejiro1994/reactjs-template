import useMediaQuery from './useMediaQuery'
export default function ResponsiveCard() {

    const isMobileSize = useMediaQuery('(max-width: 768px)')


    return (
        <div>{isMobileSize ? 'mobile view': 'desktop view'}</div>
    );
}