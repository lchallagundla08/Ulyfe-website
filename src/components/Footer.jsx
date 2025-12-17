export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <p className="muted">© {new Date().getFullYear()} Ulyfe Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
