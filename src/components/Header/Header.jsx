import Logo from './Logo'
import NavMenu from './NavMenu'
import UserImg from './UserImg'

const Header = () => {
  return (
    <nav className="Nav">
      <Logo />
      <NavMenu />
      <UserImg />
    </nav>
  )
}

export default Header
