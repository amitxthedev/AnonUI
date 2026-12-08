import anonuiMask from '../assets/anonui-mask.svg'
import SideNavBase from '../library/navigation/SideNav.jsx'

export default function SideNav(props) {
  return <SideNavBase brandIcon={anonuiMask} {...props} />
}
