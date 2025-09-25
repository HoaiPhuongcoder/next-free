import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";

function Header() {
  return (
    <div>
      <ul className="flex gap-2.5 mb-5">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/login">Đăng Nhập</Link>
        </li>
        <li>
          <Link href="/register">Đăng Ký</Link>
        </li>
      </ul>
      <ModeToggle />
    </div>
  );
}

export default Header;
