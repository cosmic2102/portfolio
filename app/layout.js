import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Neelay Jain | Computational Engineering & Scientific Computing",
  description:
    "Mechanical Engineering and Computational Data Science undergraduate. Research in numerical simulation, nonlinear dynamics, photogrammetry and engineering R&D.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-V43VPC5GW4"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-V43VPC5GW4');
            `,
          }}
        />
      </head>

      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

