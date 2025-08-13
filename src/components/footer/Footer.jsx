import f from './footer.module.css'

function Footer() {
  return (
    <footer>
     
     <section className={f.container}>

      <div className={f.oyog}>
         
   
    <div className={f.logo}>
      <img src="./logo.png" alt="" />
      <p>Virtual Class for Zoom</p>
    </div>

    <div className={f.input_box}>
      <input type="text" placeholder='Your Email' />
      <button className={f.btn}>Subscribe</button>
    </div>

    <div className="past">
      <nav>
        <ul>
          <li><a href="E">Privacy Policy</a></li>
          <li><a href="E">Privacy Policy</a></li>
          <li><a href="E">Privacy Policy</a></li>
        </ul>
      </nav>
      
    </div>

    <p>© 2021 Class Technologies Inc. </p>
      </div>
 
      
     </section>
          

    </footer>
  )
}

export default Footer