import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page paper" id="main">
      <div className="empty">
        <p className="mono dim">404</p>
        <h1 className="h2">This shirt isn’t on the rail.</h1>
        <Link href="/shop" className="cta">
          <span>Back to the shop</span>
        </Link>
      </div>
    </main>
  );
}
