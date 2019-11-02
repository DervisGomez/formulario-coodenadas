import React from 'react'
import '../components/styles/EventNew.css'
import Loading from '../components/Loading'
import FatalError from './500'
import { Link } from 'react-router-dom'

const EventNew = ({onChange, onSubmit, form}) => (
	<div className="container-fluid margin60">
		<div className="row justify-content-md-center">
			<div className="col-sm-5">
				<h3 className="text-center">Nuevo Evento</h3>
				<br/>
				<form onSubmit={onSubmit}>
					<div className="form-group">
					    <input onChange={onChange} name="latitude" type="number" step="any" className="form-control" placeholder="Latitud"/>
					</div>
					<div className="form-group">
					    <input onChange={onChange}  name="longitude" type="number" step="any" className="form-control" placeholder="Longitud"/>
					</div>
					<div className="form-group">
					    <textarea onChange={onChange}  name="description" className="form-control" type="text" placeholder="Descripción"></textarea>
					</div>
					<div className="text-center">
						<Link to="/">
							<button type="button" className="btn btn-light">Regresar</button>
						</Link>
						<button type="submit" className="btn btn-primary">Guardar</button>
					</div>
				</form>
					
			</div>
		</div>
	</div>		
)
export default EventNew