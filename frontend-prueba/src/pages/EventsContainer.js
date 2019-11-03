import React from 'react'
import Events from './Events'
import Loading from '../components/Loading'
import url from '../config'
import socketIOClient from "socket.io-client";

var socket={}

class EventsContainer extends React.Component {

	state = {
		data:[],
		loading:true,
		err:[],
		keywords:[],
		search:''
	}

	async componentDidMount (){
		socket = socketIOClient(url);
    	socket.on('newEvent', (data) =>{
    		console.log(data)
    		var list=this.state.data
    		list.push(data)
    		this.setState({
    			data:list
    		})
    	});    	
		try{
			let res = await fetch(`${url}/api/event`)
			let json = await res.json()
			this.setState({
				data:json,		
				loading: false,
				keywords:[]
			})
		} catch (err){
			this.setState({
				err,
				loading: false
			})

		}
    }

    componentWillUnmount(){
    	socket.disconnect();
    }

    handleKeyDown = async (e) => {    	
	    if (e.key === 'Enter') {
	    	var keywords=this.state.keywords
	    	var words = this.state.search.split(' ')
	    	var cant=-1
	    	if(this.state.keywords>0)
		    	cant=2
		    else
		    	cant=1
		    	
	    	for (var i = words.length - 1; i >= 0; i--) {
	    		keywords.push(words[i])
	    		socket.emit('room-add',{cant:cant,word:words[i]}) 
	    	}
	    	   
		    await this.setState({
		    	keywords:keywords,
		    	search:'',
		    	loading:true
		    })
		    let key=''
		    for(var x=0;x<this.state.keywords.length;x++){
		    	key+=this.state.keywords[x]+' '
		    }
		    try{
				let res = await fetch(`${url}/api/event?keywords=${key}`)
				let json = await res.json()
				console.log(json)
				await this.setState({
					data:json,		
					loading: false
				})
			} catch (err){
				console.log(err)
				await this.setState({
					err,
					loading: false
				})
			}
	    }
	}

	handleFetch = async() => {
		
		return true
	}

	handleOnClick= async(index) =>{
		var rows = this.state.keywords
		var dataSocket={}
		if(index<0){
			dataSocket = {cant:2,words:this.state.keywords}
			await this.setState({
				keywords:[],
				loading:true
			})
		}else{
			var row = this.state.keywords[index]			
			rows.splice(index, 1);
			console.log()
			await this.setState({
				keywords:rows,
				loading:true
			})
			if(rows.length>0){
				dataSocket = {cant:1,word:row}
			}else{
				dataSocket = {cant:2,words:[row]}
			}
		}
		socket.emit('room-remove',dataSocket)
		let key=''
		for(var x=0;x<this.state.keywords.length;x++){
		   	key+=this.state.keywords[x]+' '
		}
		try{
			let res = await fetch(`${url}/api/event?keywords=${key}`)
			let json = await res.json()
			console.log(json)
			this.setState({
				data:json,		
				loading: false
			})
		} catch (err){
			console.log(err)
			this.setState({
				err,
				loading: false
			})
		}
	}

	handleChange = e => {
		this.setState({
			[e.target.name]:e.target.value
		})
	}

	render(){
		if(this.state.loading)
            return <Loading />
		return(
			<Events
				onClick={this.handleOnClick}
				keyword={this.state.keywords}
				onChange={this.handleChange}
				search={this.setState.search}
				onKeyDown={this.handleKeyDown}
				data={this.state.data}
			/>
		)
	}
}

export default EventsContainer