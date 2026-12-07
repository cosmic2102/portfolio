import "./globals.css";
import Navbar from "../components/Navbar";
import MotionLayer from "../components/MotionLayer";

export const metadata = {
  title: "Neelay Jain | Computational Engineering & Scientific Computing",
  description:
    "Mechanical Engineering and Computational Data Science undergraduate. Research in numerical simulation, nonlinear dynamics, photogrammetry and engineering R&D.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `(()=>{let t;try{t=localStorage.getItem("nj-theme")}catch{};document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");})()`}} />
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
        <a className="skip-link" href="#content">Skip to content</a>
        <Navbar />
        <MotionLayer />
        <div id="content">{children}</div>
      </body>
    </html>
  );
}

