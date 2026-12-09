import './Project.css'
import web4 from '../../assets/web4.png'
import web5 from '../../assets/web5.png'
import web6 from '../../assets/web6.png'

const Project = () => { 
    return(
        <div className='proyect'>
            <h2 className='proyect__title'>Projects</h2>
            <div className='cards__proyect'>
                <div className="card">
                    <figure>
                        <img src={web4} alt="salida" />
                    </figure>
                    <h3 className='card__title'>Electrostation</h3>
                    <p>Project for showing charging stations in Quito.</p>
                    <div>
                        <a href="#" className=" btn btn__light">Repository</a>
                        <a href="#" className=" btn btn__light">Demo</a>
                    </div>
                </div>
                <div className="card">
                    <figure>
                        <img src={web5} alt="salida" />
                    </figure>
                    <h3 className='card__title'>Portfolio</h3>
                    <p>Project to showcase my skills and abilities.</p>
                    <div>
                        <a href="#" className=" btn btn__light">Repository</a>
                        <a href="#" className=" btn btn__light">Demo</a>
                    </div>
                </div>
                <div className="card">
                    <figure>
                        <img src={web6} alt="salida" />
                    </figure>
                    <h3 className='card__title'>MaquetSmat</h3>
                    <p>Project for selling school models.</p>
                    <div>
                        <a href="#" className=" btn btn__light">Repository</a>
                        <a href="#" className=" btn btn__light">Demo</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Project