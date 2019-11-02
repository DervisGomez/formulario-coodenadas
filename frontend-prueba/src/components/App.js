import React from 'react'
import { BrowserRouter, Route, Switch } from 'react-router-dom'
import NotFound from '../pages/NotFound'
import EventsContainer from '../pages/EventsContainer'
import EventNewConatiner from '../pages/EventNewContainer'

function App(){
	return(
		<BrowserRouter >
			<Switch>
				<Route exact path="/" component={EventsContainer}/>
				<Route exact path="/new" component={EventNewConatiner}/>
				<Route component={NotFound} />
			</Switch>
		</BrowserRouter>
	)
}

export default App