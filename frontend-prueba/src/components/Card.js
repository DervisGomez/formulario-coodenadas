import React from 'react'
import circlesImg from '../images/circles.png'
import emptyImg from '../images/empty.png'
import './styles/Card.css' 

class Card extends React.Component {

	/*constructor(props){
        super(props)
        this.state = {
            image: 'https://firebasestorage.googleapis.com/v0/b/tutoriales-e4830.appspot.com/o/bulbasaur.png?alt=media&token=567caf19-af47-414e-a9d4-3854ab24c7dc'
        }        
		//Inicializar el estado del componente
		//Enlazar eventos
		//Setear variables globales
		//El componente aun no se muestra
		console.log('constructor')
    }

    componentWilMount(){
    	//Modificar el estado
    	//No realizar llamados a API'S
    	//No realizar suscripción a eventos
    	//El componente aun no se muestra
    	console.log('componentWilMount')
    }

    componentDidMount(){
    	//El mejor momento para llamar API'S
    	//Realizar suscripción a eventos
    	//Modificar estado
        setTimeout(() => {
            this.setState({
                image: 'https://firebasestorage.googleapis.com/v0/b/tutoriales-e4830.appspot.com/o/exercise.png?alt=media&token=b9c4b236-16a9-4a56-bba2-90c9660a0f06'
            })
        }, 5000)
        console.log('componentDidMount')
    }

    componentWillReceiveProps(nextProps){
    	//Realizar cambios en los estados basado en las nuevas propiedades
    	console.log('componentWillReceiveProps')
    }

    shouldComponentUpdate(nextProps,nextState){
    	//Validar si queremos renderizar o no el componente
    	console.log('shouldComponentUpdate')
    	return true
    }

    componentWillUpdate(nextProps,nextState){
    	//Despues del anterio y este devuel un true
    	//Realizar cualquier tipo de preparación antes de que se actualice la ui
    	console.log('componentWillUpdate')
    }

    componentDidUpdate(prevProps,prevState){
    	console.log('componentDidUpdate')
    }

    componentWillUnmount(){
    	//Dejar de escruchat eventos
    	//Desuscribirse de un websocket
    	//Cancelar peticiones HTTP
    	console.log('componentWillUnmount')
    }

    componentDidCatch(){
    	//Control de errores
    	console.log('componentDidCatch')
    }*/

	render(){
		//Debe ser una funcion pura
		//No debe modificar el estado
		//EL componente ya se muestra
		 const { title, description, img, leftColor, rightColor } = this.props
		return (
			<div className="card mx-auto Fitness-Card"
            style={{
                backgroundImage: `url(${circlesImg}), linear-gradient(to right, ${leftColor || '#56CCF2'}  , ${rightColor|| '#2F80ED'}) `
            }}
            >
                <div className="card-body">
                    <div className="row center">
                        <div className="col-6">
                            <img src={img || emptyImg} className="float-right" alt="exercise"/>
                        </div> 
                        <div className="col-6 Fitness-Card-Info">
                            <h1>{title}</h1>
                            <p>{description}</p>
                        </div>
                    </div>
                </div>
            </div>
		)
	}
}

export default Card