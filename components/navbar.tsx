export default function NavBar() {
  return (
    <nav className="flex flex-1 flex-row">
      <p>DOHACK</p>
      <ul className="flex flex-1 flex-row justify-around">
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
        <li>
          <a href="/press">Press</a>
        </li>
      </ul>
    </nav>
  );
}
