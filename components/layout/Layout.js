import Link from "next/link"
import { useRouter } from "next/router"

function Layout({children}) {
  const router = useRouter();
  return (
    <>
        <header className="header">
            <h2>Novin CRM</h2>
            {router.pathname !=="/add-customer" ? (<Link href="/add-customer">Add Customer</Link>) : null}
        </header>
        <div className="main">{children}</div>
        <footer className="footer">
            <a rel="noreferrer" >Novin.ir</a>
            Developed By Farouq With Love &copy;
        </footer>
    
    </>
  )
}

export default Layout