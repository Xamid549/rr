import  a from './header.module.css'

function Header() {
  return (
    <div className={a.container}>

        <header>
           <img src="./logo.png" alt="" />
           <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Home</a></li>
                <li><a href="#">Home</a></li>
                <li><a href="#">Home</a></li>
                  <button className={a.btn}>Login</button>
            <button className={a.btn2}>Sign Up</button> 
            </ul>
          
           </nav>

        </header>

        <main>
          
           <section className={a.text_box}>
                <h1><span>Studying</span> Online is now much easier</h1>    
                <p>Skilline is an interesting platform that will teach you in more an interactive way</p>

                    <button className={a.btn3}>Join for free</button>
           </section>

           <img src="./rasm.png" alt="" />

        </main>
    </div>
  )
}

export default Header