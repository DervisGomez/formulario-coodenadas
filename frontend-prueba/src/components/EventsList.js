import React from 'react'
import GoogleMapReact from 'google-map-react'
import Maker from './Maker'

class EventsList extends React.Component {
	static defaultProps = {
    center: {
      lat: 12,
      lng: 12
    },
    zoom: 4
  };

  	constructor(props){
        super(props)
    }
 
  render() {  	
	const { data } = this.props
    return (
      // Important! Always set the container height explicitly
      <div style={{ height: '100vh', width: '100%' }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: '' }}
          defaultCenter={this.props.center}
          defaultZoom={this.props.zoom}
        >
        	{
	        	data.map((maker) => {
	        		return (
		        		<Maker
		        			key={maker._id}
				            lat={maker.location.coordinates[0]}
				            lng={maker.location.coordinates[1]}
				            text={maker.description}
		          		/>
	          		)
	        	})
	        }
          
        </GoogleMapReact>
      </div>
    );
  }
}

export default EventsList