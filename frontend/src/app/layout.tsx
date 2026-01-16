import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header>
            <nav>
              <h1>Todo App</h1>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/login">Login</a></li>
                <li><a href="/signup">Sign Up</a></li>
              </ul>
            </nav>
          </header>
          <main>{children}</main>
          <footer>
            <p>© 2026 Todo App. All rights reserved.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}