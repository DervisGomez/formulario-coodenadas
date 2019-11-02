import React from 'react'
import './styles/Search.css';
import { Link } from 'react-router-dom'


const Search = ({onChange,search,onKeyDown}) => (
	<div className="container-fluid bg-dark position-fixed padding-search">
		<div className="row">
			<div className="col-sm-2">
				<h3 className="text-white">Events</h3>
			</div>
			<div className="col-sm-7">
				<input type="text" name="search" className="form-control" id="search" placeholder="Search" onChange={onChange} value={search} onKeyDown={onKeyDown}/>
			</div>
			<div className="col-sm-3">
				<Link to="/new">
					<button type="button" className="btn btn-info btn-block">New Event</button>
				</Link>
				
			</div>
		</div>
	</div>
)

export default Search